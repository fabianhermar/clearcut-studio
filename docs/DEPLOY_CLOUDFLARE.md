# Despliegue en Cloudflare Workers

La aplicación corre en Cloudflare Workers con el adaptador [OpenNext](https://opennext.js.org/cloudflare).

| Archivo | Para qué sirve |
| --- | --- |
| `wrangler.jsonc` | Worker, recursos estáticos y límites de peticiones de las rutas de IA |
| `open-next.config.ts` | Caché de las páginas prerenderizadas |
| `worker.ts` | Entrada del Worker (OpenNext + Sentry) |
| `security-headers.mjs` | Cabeceras de seguridad de páginas y API |
| `public/_headers` | Las mismas cabeceras para los archivos estáticos (un test comprueba que coincidan) |

## Comandos

```bash
pnpm dev               # desarrollo con Next.js
pnpm cf:preview        # build y ejecución local en el runtime de Workers
pnpm cf:deploy         # build y despliegue (requiere `pnpm exec wrangler login`)
pnpm test:e2e:workers  # suite e2e contra el build de Cloudflare (tras `pnpm cf:build`)
```

En Windows, OpenNext funciona pero sin garantía oficial; el despliegue recomendado es desde CI o Workers Builds (Linux).

## Variables de entorno

**De compilación** (Next las incrusta en el código; deben existir al compilar, en GitHub o en *Workers Builds → Build variables*):

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (opcional), `NEXT_PUBLIC_CREDITS_PURCHASE_ENABLED`

**De ejecución** (en el Worker: *Settings → Variables and Secrets*, o `pnpm exec wrangler secret put NOMBRE`):

- `NEXT_PUBLIC_SENTRY_DSN` (sin ella no se registran errores del servidor)
- `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`
- `POLAR_ACCESS_TOKEN`, `POLAR_WEBHOOK_SECRET`, `POLAR_SERVER`, `POLAR_PRODUCT_*`
- `CREDITS_PURCHASE_ENABLED`, `CLEARCUT_AI_*`

`.env.example` describe cada una. `wrangler.jsonc` conserva las variables creadas en el panel (`keep_vars`).

Para probar en local con secretos, usa `.env.local` o un archivo `.dev.vars` (ignorados por git).

## Pasos de la migración

1. Crea un token de API de Cloudflare con la plantilla *Edit Cloudflare Workers*.
2. Elige **una** forma de desplegar:
   - **GitHub Actions:** añade los secretos `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID` y las variables de compilación. Cada push a `main` despliega.
   - **Workers Builds:** conecta el repositorio con `pnpm exec opennextjs-cloudflare build` como comando de build y `pnpm exec opennextjs-cloudflare deploy -- --keep-vars` como comando de deploy. No añadas entonces los secretos de Cloudflare en GitHub.
3. Despliega y prueba la URL `*.workers.dev`.
4. Carga las variables de ejecución.
5. Añade `ccut.app` como *Custom Domain* del Worker.
6. Actualiza las URL externas si cambia el dominio: *Redirect URLs* de Supabase, orígenes y URI de redirección de Google OAuth y el webhook de Polar (`/api/billing/webhook`).
7. Cuando todo funcione, elimina el proyecto de Vercel y los secretos `VERCEL_*`.

## Ajustes de la zona en Cloudflare

Estas funciones modifican el HTML o los scripts y chocan con la CSP. Déjalas **desactivadas**:

- Rocket Loader
- Inyección automática de Web Analytics
- Email Address Obfuscation

Activa **Always Use HTTPS**.

## Límites a tener en cuenta

- Los límites de peticiones de `wrangler.jsonc` se cuentan por ubicación de Cloudflare, no globalmente.
- Un Worker tiene 128 MB de memoria. Los videos se transmiten al navegador sin cargarlos; las imágenes, el audio y los videos que Google incluye en su respuesta sí pasan por memoria.
- El plan gratuito limita la CPU a 10 ms por petición; para las rutas de IA usa el plan de pago.
