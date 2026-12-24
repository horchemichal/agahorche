import type { BlogPostRecord } from "@/lib/database/repositories/blog-repository";

/**
 * „Czytaj też” pod wpisem. Najpierw ta sama kategoria, potem reszta.
 * W każdej grupie bierzemy wpisy następne po bieżącym (w kółko), a nie
 * najnowsze: dzięki temu linki rozkładają się równo i żaden wpis nie zostaje
 * bez odnośnika.
 */
export function podobneWpisy(
  post: Pick<BlogPostRecord, "slug" | "category">,
  opublikowane: BlogPostRecord[],
  ile = 4,
): BlogPostRecord[] {
  const wKolejnosci = [...opublikowane].sort(
    (a, b) =>
      String(new Date(a.publishedAt ?? 0).toISOString()).localeCompare(
        String(new Date(b.publishedAt ?? 0).toISOString()),
      ) || a.slug.localeCompare(b.slug),
  );
  const i = wKolejnosci.findIndex((p) => p.slug === post.slug);
  const poBiezacym = [...wKolejnosci.slice(i + 1), ...wKolejnosci.slice(0, Math.max(i, 0))];
  const taSama = poBiezacym.filter((p) => p.category === post.category);
  const inne = poBiezacym.filter((p) => p.category !== post.category);
  return [...taSama.slice(0, ile - 1), ...inne, ...taSama.slice(ile - 1)].slice(0, ile);
}
