import {
  articles,
  formatArticleDate,
  getArticleBySlug,
  getLatestArticles,
  type ContentBlock,
} from "@/data/articles";
import { toStaticParams } from "@/lib/static-params";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return toStaticParams(articles);
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getArticleBySlug((await params).slug);
  if (!article) return {};
  return { title: `${article.title} | NWRFHP`, description: article.excerpt };
}

function RenderBlock({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="mt-6 text-lg leading-[1.75] text-neutral-800">{block.text}</p>;
    case "section-heading":
      return (
        <h2 className="mt-12 text-2xl font-bold tracking-tight text-neutral-950 lg:text-3xl">
          {block.heading}
        </h2>
      );
    case "bullets":
      return (
        <ul className="mt-6 list-disc space-y-3 pl-6 text-lg leading-[1.75] text-neutral-800 marker:text-primary-500">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="mt-10 font-display text-2xl font-bold leading-snug text-primary-500">
          {block.text}
        </blockquote>
      );
    case "image":
      return (
        <figure className="mt-10">
          <div className="relative -mx-4 aspect-[16/9] bg-neutral-100 sm:mx-0">
            <Image
              src={block.src}
              alt={block.alt}
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-neutral-600">{block.caption}</figcaption>
          )}
        </figure>
      );
    case "closing":
      return (
        <p className="mt-10 bg-primary-50/60 p-6 text-lg leading-[1.75] text-neutral-800">
          {block.text}
        </p>
      );
    case "about":
      return (
        <div className="mt-12 border-t border-neutral-300 pt-6">
          <h2 className="text-lg font-bold text-neutral-950">{block.heading}</h2>
          {block.text.split("\n\n").map((text) => (
            <p key={text} className="mt-3 leading-relaxed text-neutral-700">
              {text}
            </p>
          ))}
        </div>
      );
    default:
      return null;
  }
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const otherArticles = getLatestArticles()
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <article className="bg-white pb-12 lg:pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:pt-14">
        <Link
          href="/articles"
          className="inline-block py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
        >
          All articles
        </Link>
        <h1 className="mt-3 text-[2.125rem] font-extrabold leading-[1.1] tracking-tight text-neutral-950 sm:text-5xl">
          {article.title}
        </h1>
        {article.subtitle && (
          <p className="mt-4 text-xl leading-relaxed text-neutral-700">{article.subtitle}</p>
        )}
        <p className="mt-4 text-neutral-600">
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>,{" "}
          {article.location}
        </p>
      </div>
      <div className="relative mx-auto mt-8 aspect-[16/9] max-w-5xl bg-neutral-100">
        <Image
          src={article.coverImage}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="mx-auto max-w-3xl px-4 pt-4 sm:px-6">
        {article.content.map((block, index) => (
          <RenderBlock key={index} block={block} />
        ))}
        {otherArticles.length > 0 && (
          <nav aria-labelledby="more-heading" className="mt-16 border-t border-neutral-300 pt-6">
            <h2 id="more-heading" className="text-2xl font-bold text-neutral-950">
              More articles
            </h2>
            <ul>
              {otherArticles.map((item) => (
                <li key={item.id} className="border-b border-neutral-300">
                  <Link
                    href={`/articles/${item.slug}`}
                    className="block py-4 text-lg font-semibold text-primary-500 hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </article>
  );
}
