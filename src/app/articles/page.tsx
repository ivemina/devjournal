import type { Metadata } from "next";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getPublishedArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Notes on the projects I build and what I learn while building them.",
};

export default function ArticlesPage() {
  const articles = getPublishedArticles();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Articles</h1>
      <p className="mt-3 max-w-prose text-foreground/70">
        Notes on the projects I build and what I learn while building them.
      </p>

      {articles.length === 0 ? (
        <p className="mt-12 text-foreground/70">No articles yet.</p>
      ) : (
        <ul className="mt-12 divide-y divide-foreground/15 border-y border-foreground/15">
          {articles.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}