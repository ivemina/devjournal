import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

export function ArticleContent({ content }: { content: string }) {
  return (
    <div className="article-content">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{ h1: "h2" }}
      >
        {content}
      </Markdown>
    </div>
  );
}