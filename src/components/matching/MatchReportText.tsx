// Renders the small Markdown subset used in match reports, without injecting HTML.
function inline(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

export function MatchReportText({ content }: { content: string }) {
  return (
    <div className="space-y-2 text-sm leading-relaxed text-slate-700">
      {content.split("\n").map((line, i) => {
        const heading = line.match(/^#{1,4}\s+(.*)/);
        if (heading) return <h2 key={i} className="pt-3 text-base font-semibold text-slate-900">{inline(heading[1])}</h2>;
        const item = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);
        if (item) return <p key={i} className="pl-4 -indent-3">• {inline(item[1])}</p>;
        if (!line.trim() || /^-{3,}$/.test(line.trim())) return null;
        return <p key={i}>{inline(line)}</p>;
      })}
    </div>
  );
}
