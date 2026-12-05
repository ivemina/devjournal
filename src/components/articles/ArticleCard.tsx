import Link from "next/link";
import type { ArticleSummary } from "@/types/article";
import { formatDate } from "@/lib/utils/format-date";

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="py-8">
      <h2 className="text-2xl font-semibold tracking-tight">
        <Link
          href={`/articles/${article.slug}`}
          className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {article.title}
        </Link>
      </h2>

      <p className="mt-3 max-w-prose leading-7 text-foreground/80">
        {article.excerpt}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground/70">
        <span>{article.category}</span>
        {article.publishedAt && (
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
        )}
        <span>{article.readingTime} min read</span>
        {article.isSample && (
          <span className="rounded border border-foreground/30 px-1.5 text-xs">
            Sample
          </span>
        )}
      </div>

      <ul aria-label="Tags" className="mt-3 flex flex-wrap gap-x-3 text-sm text-foreground/70">
        {article.tags.map((tag) => (
          <li key={tag}>#{tag}</li>
        ))}
      </ul>
    </article>
  );
}