const Highlight = ({ text, q }: { text: string; q: string }) => {
  if (!q) return <span>text</span>;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <span>
      {before} <mark> {match} </mark>
      {after}
    </span>
  );
};

export default Highlight;
