import type { Article } from "@/types/article";

export const articles: Article[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js",
    excerpt:
      "An introduction to building modern web applications with Next.js and the App Router.",
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript"],
    publishedAt: "2026-11-20",
    readingTime: 6,
  },
  {
    slug: "understanding-typescript",
    title: "Understanding TypeScript",
    excerpt:
      "Learn how TypeScript's type system helps you write safer and more maintainable code.",
    category: "Programming",
    tags: ["TypeScript", "JavaScript"],
    publishedAt: "2026-11-15",
    readingTime: 8,
  },
  {
    slug: "building-better-apis",
    title: "Building Better APIs",
    excerpt:
      "Explore practical principles for designing reliable and maintainable APIs.",
    category: "Backend Development",
    tags: ["API", "Backend", "Node.js"],
    publishedAt: "2026-11-10",
    readingTime: 5,
  },
];