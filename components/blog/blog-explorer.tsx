"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export interface BlogExplorerItem {
  slug: string;
  category: string;
  searchText: string;
  /** Server-rendered card, so filtering ships no extra rendering code to the browser. */
  card: ReactNode;
}

interface BlogExplorerProps {
  /** Newest first; the first one is the article featured in `hero`. */
  items: BlogExplorerItem[];
  hero: ReactNode;
  filters: ReactNode;
  lang: string;
}

interface BlogExplorerViewProps extends BlogExplorerProps {
  category?: string | null;
  sort?: string | null;
  query?: string | null;
}

export function BlogExplorerView({
  items,
  hero,
  filters,
  lang,
  category,
  sort,
  query,
}: BlogExplorerViewProps) {
  const isEs = lang === "es";
  const activeCategory = category && category !== "All" ? category : null;
  const needle = query?.toLowerCase() || null;
  const isFiltering = Boolean(activeCategory || needle);

  const visible = items.filter(
    (item, index) =>
      (isFiltering || index > 0) &&
      (!activeCategory || item.category === activeCategory) &&
      (!needle || item.searchText.includes(needle))
  );
  if (sort === "oldest") visible.reverse();

  return (
    <>
      {!isFiltering && hero}
      {filters}
      {visible.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visible.map((item) => (
            <div key={item.slug} className="h-full">
              {item.card}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-card rounded-2xl shadow-2xs border border-border">
          <p className="text-muted-foreground text-sm font-accent mb-4">
            {isEs
              ? "No se encontraron artículos que coincidan con esos criterios."
              : "No articles matched those search criteria."}
          </p>
          <Link
            href={`/${lang}/blog`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover transition-colors font-accent"
          >
            {isEs ? "Ver todos los artículos" : "View all articles"}
          </Link>
        </div>
      )}
    </>
  );
}

export function BlogExplorer(props: BlogExplorerProps) {
  const searchParams = useSearchParams();
  return (
    <BlogExplorerView
      {...props}
      category={searchParams.get("category")}
      sort={searchParams.get("sort")}
      query={searchParams.get("q")}
    />
  );
}
