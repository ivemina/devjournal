import type { Article, ArticleSummary } from "@/types/article";
import { calculateReadingTime } from "@/lib/utils/reading-time";

type ArticleInput = Omit<Article, "readingTime">;

// Slugs must be unique: they become the URL of each article.
const rawArticles: ArticleInput[] = [
  {
    id: "post-1",
    slug: "what-i-learned-building-my-first-full-stack-project",
    title: "What I learned building and deploying my first full-stack project",
    excerpt:
      "Notes from building a task tracker with a React client, and the errors that taught me the most.",
    category: "Projects",
    tags: ["FastAPI", "React", "Docker"],
    coverImage: null,
    status: "published",
    publishedAt: "2026-12-05T12:00:00Z",
    updatedAt: "2026-12-05T12:00:00Z",
    isSample: false,
    content: `I built a small task tracker to learn how the pieces of a full-stack application fit together: a FastAPI backend, a PostgreSQL database, a React and TypeScript client, and automated tests.

The part that taught me the most was authentication. Passwords are stored as Argon2 hashes, logins return a signed token, and every task query is filtered by the logged-in user, so one user can never read another user's tasks. Writing tests that try to read and delete another user's task made that rule concrete.

The error I remember best came on deployment. The React app on Vercel could not talk to the API on Render, and the browser console reported a CORS error. The API was only allowing my local development address. Adding the live site's address to the API's allowed origins fixed it, and I learned that CORS is a rule enforced by the browser, not a protection for the API itself.

Docker and database migrations were the other big lessons. Migrations let me change the database without dropping tables, and Docker Compose meant the API and its database started the same way on any machine.`,
  },
  {
    id: "sample-1",
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js",
    excerpt:
      "An introduction to routing and Server Components in the Next.js App Router.",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript"],
    coverImage: null,
    status: "published",
    publishedAt: "2026-11-20T09:00:00Z",
    updatedAt: "2026-11-20T09:00:00Z",
    isSample: true,
        content: `Next.js is a React framework that adds routing, server rendering and a build system.

## How routing works

In the App Router, each folder under src/app is a route, and the page.tsx file inside it is the page for that route. A folder named [slug] becomes a dynamic route, and the value arrives as a parameter.

~~~typescript
type Params = { slug: string };

export async function getTitle(params: Promise<Params>) {
  const { slug } = await params;
  return slug.replaceAll("-", " ");
}
~~~

## Server and Client Components

Pages are Server Components by default, so they render on the server and send finished HTML to the browser. Parts of a page that need interactivity opt in to running in the browser:

- Add "use client" at the top of the file
- Keep client components small
- Pass data down as props`,},
  {
    id: "sample-2",
    slug: "understanding-typescript",
    title: "Understanding TypeScript",
    excerpt:
      "How a static type system catches mistakes before your code runs.",
    category: "Programming",
    tags: ["TypeScript", "JavaScript"],
    coverImage: null,
    status: "published",
    publishedAt: "2026-11-15T09:00:00Z",
    updatedAt: "2026-11-15T09:00:00Z",
    isSample: true,
    content: `TypeScript adds static types to JavaScript. You describe the shape of your data, and the compiler checks that your code uses it correctly before anything runs.

The types are erased when the code is compiled, so they cost nothing at runtime. Their value is in the editor and the build: a misspelled property or a missing field shows up as an error straight away, not as a bug in production.`,
  },
  {
    id: "sample-3",
    slug: "building-better-apis",
    title: "Building Better APIs",
    excerpt:
      "Practical principles for APIs that are predictable and safe to use.",
    category: "Backend",
    tags: ["API", "Backend"],
    coverImage: null,
    status: "published",
    publishedAt: "2026-11-10T09:00:00Z",
    updatedAt: "2026-11-10T09:00:00Z",
    isSample: true,
    content: `A good API is predictable. It uses the right HTTP method for each action, returns meaningful status codes, and validates every input on the server instead of trusting the client.

It also avoids leaking internal details. A user who sends bad data should get a clear message about what to fix, and never a stack trace or a hint about how the system is built.`,
  },
];

const articles: Article[] = rawArticles.map((article) => ({
  ...article,
  readingTime: calculateReadingTime(article.content),
}));

function toSummary(article: Article): ArticleSummary {
  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    tags: article.tags,
    coverImage: article.coverImage,
    publishedAt: article.publishedAt,
    readingTime: article.readingTime,
    isSample: article.isSample,
  };
}

export function getPublishedArticles(): ArticleSummary[] {
  return articles
    .filter((article) => article.status === "published")
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""))
    .map(toSummary);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(
    (article) => article.slug === slug && article.status === "published",
  );
}