import type { SearchItem } from "@/types/search";
import styles from "./SearchResult.module.css";
import { Card, CardTitle, CardDescription } from "@/components/atoms";
import { Highlight } from "@/components/atoms";

type Props = { items: SearchItem[]; query: string };

const SearchResults = ({ items, query }: Props) => {
  if (!query.trim())
    return <div className={styles.empty}>Start typing your query…</div>;
  if (query.trim() && items.length === 0)
    return <div className={styles.empty}>Nothing found.</div>;

  return (
    <div className={styles.grid}>
      {items.map((it) => (
        <Card key={it.id}>
          <CardTitle>
            <Highlight text={it.title} q={query} />
          </CardTitle>
          <CardDescription>
            <Highlight text={it.description} q={query} />
          </CardDescription>
        </Card>
      ))}
    </div>
  );
};

export default SearchResults;
