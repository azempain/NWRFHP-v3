import { formatArticleDate, getFeaturedArticle } from "@/data/articles";
import Image from "next/image";
import Link from "next/link";

export function NewsSection() {
  const article = getFeaturedArticle();
  if (!article) return null;

  return (
    <section className="py-12 lg:py-20">
      <div className="container">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
            Latest news
          </h2>
          <Link
            href="/articles"
            className="shrink-0 py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
          >
            All articles
          </Link>
        </div>
        <article className="mt-6 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-14">
          <div className="relative -mx-4 aspect-[16/9] sm:mx-0">
            <Image
              src={article.coverImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-neutral-600">
              <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
            </p>
            <h3 className="mt-2 text-2xl font-bold leading-tight text-neutral-950 lg:text-3xl">
              <Link href={`/articles/${article.slug}`} className="hover:text-primary-500">
                {article.title}
              </Link>
            </h3>
            <p className="mt-3 line-clamp-4 leading-relaxed text-neutral-700">{article.excerpt}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
