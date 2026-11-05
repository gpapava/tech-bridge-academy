import Link from "next/link";
import type { ReactNode } from "react";

// Renders the small subset of inline markup used in translated legal texts:
// **bold** and [label](url). Anything else is shown as plain text.
export function LegalText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          if (href.startsWith("/")) return <Link key={i} href={href}>{label}</Link>;
          if (href.startsWith("mailto:")) return <a key={i} href={href}>{label}</a>;
          return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">{label}</a>;
        }
        return part;
      })}
    </>
  );
}

type Block = string | string[];
export type LegalSection = [string, Block[]];

export function LegalSections({ sections }: { sections: LegalSection[] }) {
  return (
    <>
      {sections.map(([heading, blocks]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {blocks.map((block, i) =>
            Array.isArray(block) ? (
              <ul key={i}>
                {block.map((item, j) => (
                  <li key={j}><LegalText text={item} /></li>
                ))}
              </ul>
            ) : (
              <p key={i}><LegalText text={block} /></p>
            )
          )}
        </section>
      ))}
    </>
  );
}
