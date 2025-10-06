'use client';
import SearchBar from "@/components/molecules/search-bar";
import { useSearch } from "@/hooks/use-search";
import { useSearchParams } from "next/navigation";
import styles from "./SearchWidget.module.css";
import SearchResults from "../search-result";

const SearchWidget = () => {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const { query, loading, onChange, onClear, error, results } = useSearch(
    initialQuery,
    300
  );

  return (
    <>
      <section className={styles.controls}>
        <SearchBar
          value={query}
          loading={loading}
          onChange={onChange}
          onClear={onClear}
        />
      </section>

      {error ? <div className={styles.error}>{error}</div> : null}

      <section className={styles.results}>
        <SearchResults items={results} query={query} />
      </section>
    </>
  );
};

export default SearchWidget;
