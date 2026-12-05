import Link from "next/link";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getPublishedArticles } from "@/lib/articles";

export default function HomePage() {
  const latest = getPublishedArticles().slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <section>
        <h1 className="text-5xl font-semibold leading-tight tracking-tight">
          Notes on building software, one project at a time.
        </h1>
        <p className="mt-6 max-w-prose text-lg leading-8 text-muted">
          I&apos;m a computer science student writing about the projects I
          build and the mistakes that teach me the most.
        </p>
        <Link
          href="/articles"
          className="mt-8 inline-block rounded border border-foreground px-4 py-2 text-sm font-medium hover:bg-foreground hover:text-background"
        >
          Read the articles
        </Link>
      </section>

      <section aria-label="Latest articles" className="mt-20">
        <p className="text-sm font-medium text-muted">Latest articles</p>
        <ul className="mt-4 divide-y divide-foreground/15 border-y border-foreground/15">
          {latest.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
        <Link
          href="/articles"
          className="mt-6 inline-block text-sm text-accent hover:underline"
        >
          All articles
        </Link>
      </section>
    </main>
  );
}