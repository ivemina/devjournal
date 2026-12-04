import Link from "next/link";
import { articles } from "@/lib/articles";

export default function ArticlesPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="mb-12">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-600">
          DevJournal
        </p>

        <h1 className="text-4xl font-bold tracking-tight">
          All Articles
        </h1>

        <p className="mt-4 text-gray-600">
          Thoughts, tutorials, and insights about software development.
        </p>
      </header>

      <div className="grid gap-8">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="rounded-xl border border-gray-200 p-6 transition hover:border-blue-400"
          >
            <p className="mb-3 text-sm font-medium text-blue-600">
              {article.category}
            </p>

            <h2 className="text-2xl font-semibold">
              <Link
                href={`/articles/${article.slug}`}
                className="hover:text-blue-600"
              >
                {article.title}
              </Link>
            </h2>

            <p className="mt-3 leading-7 text-gray-600">
              {article.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
              <span>{article.publishedAt}</span>
              <span>{article.readingTime} min read</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}