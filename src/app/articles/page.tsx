import { PageHeader } from "@/components/shared/page-header";
import { formatArticleDate, getLatestArticles } from "@/data/articles";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Articles | NWRFHP",
  description:
    "Latest news, articles, and updates from the North West Regional Fund for Health Promotion.",
};

export default function ArticlesPage() {
  const articles = getLatestArticles();

  return (
    <>
      <PageHeader title="Articles" description="News and updates from our work in the region." />
      <section className="bg-white py-10 lg:py-16">
        <div className="container">
          {articles.length === 0 && (
            <p className="text-lg text-neutral-700">There are no articles yet.</p>
          )}
          <ul className="grid grid-cols-1 gap-12">
            {articles.map((article, index) => (
              <li
                key={article.id}
                className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-14"
              >
                <div className="relative -mx-4 aspect-[16/9] bg-neutral-100 sm:mx-0">
                  <Image
                    src={article.coverImage}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-neutral-600">
                    <time dateTime={article.publishedAt}>
                      {formatArticleDate(article.publishedAt)}
                    </time>
                    , {article.location}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold leading-tight text-neutral-950 lg:text-3xl">
                    <Link href={`/articles/${article.slug}`} className="hover:text-primary-500">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed text-neutral-700">{article.excerpt}</p>
                  <Link
                    href={`/articles/${article.slug}`}
                    aria-label={`Read ${article.title}`}
                    className="mt-2 inline-block py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
                  >
                    Read the article
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
