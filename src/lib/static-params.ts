// Listing params makes the Next.js 15 dev server rewrite a manifest that other
// requests are reading, which causes random 500s. Next.js 16 fixes this.
export function toStaticParams(items: { slug: string }[]) {
  if (process.env.NODE_ENV === "development") return [];
  return items.map(({ slug }) => ({ slug }));
}
