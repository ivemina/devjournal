import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, getPublishedArticles } from "@/lib/articles";
import { formatDate } from "@/lib/utils/format-date";

type PageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link
        href="/articles"
        className="text-sm text-foreground/70 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Back to articles
      </Link>

      <article className="mt-8">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight">
          {article.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground/70">
          <span>{article.category}</span>
          {article.publishedAt && (
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
          )}
          <span>{article.readingTime} min read</span>
        </div>

        {article.isSample && (
          <p className="mt-6 rounded border border-foreground/30 p-3 text-sm">
            This is a sample article used to fill out the layout. It is not
            personal experience.
          </p>
        )}

        <div className="mt-10 space-y-5 text-lg leading-8">
          {article.content.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}