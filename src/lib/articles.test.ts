import { describe, expect, it } from "vitest";
import { getArticleBySlug, getPublishedArticles } from "./articles";

describe("getPublishedArticles", () => {
  it("has a unique slug for every article", () => {
    const slugs = getPublishedArticles().map((article) => article.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("returns the newest article first", () => {
    const dates = getPublishedArticles().map(
      (article) => article.publishedAt ?? "",
    );
    expect(dates).toEqual([...dates].sort().reverse());
  });
});

describe("getArticleBySlug", () => {
  it("returns undefined for an unknown slug", () => {
    expect(getArticleBySlug("does-not-exist")).toBeUndefined();
  });

  it("returns the article with a calculated reading time", () => {
    const article = getArticleBySlug("getting-started-with-nextjs");
    expect(article?.readingTime).toBeGreaterThanOrEqual(1);
  });
});