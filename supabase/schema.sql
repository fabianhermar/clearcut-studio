-- ============================================================================
-- ClearCut Studio — Supabase Postgres Schema (Phase 2 Auth + Phase 3 Billing)
-- Follows Supabase RLS & Postgres Security Best Practices
-- ============================================================================

-- Private schema for privileged server-only RPCs (never exposed to Data API)
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

-- 1. Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  preferred_locale text not null default 'es' check (preferred_locale in ('es', 'en')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

revoke all on public.profiles from anon;
grant select, update on public.profiles to authenticated;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Auto-create profile whenever a user signs up (OAuth or Email)
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(
      new.raw_user_meta_data ->> 'full_name',
      new.raw_user_meta_data ->> 'name',
      split_part(coalesce(new.email, ''), '@', 1)
    ),
    coalesce(
      new.raw_user_meta_data ->> 'avatar_url',
      new.raw_user_meta_data ->> 'picture'
    )
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
    updated_at = now();
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure private.handle_new_user();

-- 2. Subscriptions (Managed exclusively by server/webhooks via service_role)
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  billing_provider text not null check (billing_provider in ('polar', 'stripe', 'lemonsqueezy', 'paddle')),
  provider_customer_id text,
  provider_subscription_id text unique,
  plan_code text not null default 'free',
  status text not null default 'inactive' check (
    status in ('inactive', 'trialing', 'active', 'past_due', 'canceled', 'paused')
  ),
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

revoke all on public.subscriptions from anon;
grant select on public.subscriptions to authenticated;

drop policy if exists "Users can view their own subscription" on public.subscriptions;
create policy "Users can view their own subscription"
  on public.subscriptions for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 3. Immutable Credit Ledger (Zero race-condition balance accounting)
create table if not exists public.credit_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  delta integer not null check (delta <> 0),
  reason text not null check (
    reason in (
      'pack_purchase',
      'subscription_grant',
      'generation_debit',
      'generation_refund',
      'promo_grant',
      'manual_adjustment'
    )
  ),
  model_id text,
  idempotency_key text unique,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists credit_ledger_user_created_idx
  on public.credit_ledger (user_id, created_at desc);

alter table public.credit_ledger enable row level security;

revoke all on public.credit_ledger from anon;
grant select on public.credit_ledger to authenticated;

drop policy if exists "Users can view their own credit ledger" on public.credit_ledger;
create policy "Users can view their own credit ledger"
  on public.credit_ledger for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 4. RLS-enforced helper: Authenticated user reads their own credit balance
create or replace function public.get_my_credit_balance()
returns integer
language sql
stable
security invoker
set search_path = public
as $$
  select coalesce(sum(delta), 0)::integer
  from public.credit_ledger
  where user_id = (select auth.uid());
$$;

revoke all on function public.get_my_credit_balance() from public, anon;
grant execute on function public.get_my_credit_balance() to authenticated;

-- 5. Privileged Atomic Debit RPC (private schema, service_role ONLY)
create or replace function private.consume_credits(
  p_user_id uuid,
  p_cost integer,
  p_model_id text,
  p_idempotency_key text,
  p_metadata jsonb default '{}'::jsonb
)
returns table (ok boolean, remaining_balance integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_balance integer;
begin
  if p_cost <= 0 then
    raise exception 'Credit cost must be positive';
  end if;

  -- Serialize concurrent credit debits for the same user inside this transaction
  perform pg_advisory_xact_lock(hashtext(p_user_id::text));

  -- Idempotency check
  if exists (select 1 from public.credit_ledger where idempotency_key = p_idempotency_key) then
    select coalesce(sum(delta), 0)::integer into v_balance
    from public.credit_ledger where user_id = p_user_id;
    return query select true, v_balance;
    return;
  end if;

  select coalesce(sum(delta), 0)::integer into v_balance
  from public.credit_ledger where user_id = p_user_id;

  if v_balance < p_cost then
    return query select false, v_balance;
    return;
  end if;

  insert into public.credit_ledger (user_id, delta, reason, model_id, idempotency_key, metadata)
  values (p_user_id, -p_cost, 'generation_debit', p_model_id, p_idempotency_key, p_metadata);

  return query select true, (v_balance - p_cost);
end;
$$;

revoke all on function private.consume_credits(uuid, integer, text, text, jsonb) from public, anon, authenticated;
grant execute on function private.consume_credits(uuid, integer, text, text, jsonb) to service_role;
