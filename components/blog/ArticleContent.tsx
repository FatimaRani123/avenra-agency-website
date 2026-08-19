type ArticleContentProps = {
  content: string;
};

function normaliseText(value: string) {
  return value.replace(/\n+/g, " ").trim();
}

export function ArticleContent({ content }: ArticleContentProps) {
  const blocks = content.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean);

  return (
    <div className="article-content">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) return <h3 key={index}>{block.slice(4)}</h3>;
        if (block.startsWith("## ")) return <h2 key={index}>{block.slice(3)}</h2>;
        if (block.startsWith("# ")) return <h2 key={index}>{block.slice(2)}</h2>;
        if (block.startsWith("> ")) return <blockquote key={index}>{normaliseText(block.slice(2))}</blockquote>;

        const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
        if (lines.length > 0 && lines.every((line) => line.startsWith("- "))) {
          return <ul key={index}>{lines.map((line, lineIndex) => <li key={lineIndex}>{line.slice(2)}</li>)}</ul>;
        }

        return <p key={index}>{normaliseText(block)}</p>;
      })}
    </div>
  );
}
