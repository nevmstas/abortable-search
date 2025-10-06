"use client";
import { useEffect, useState } from "react";
import type { SearchItem } from "@/types/search";
import { fetchSearch } from "@/lib/search-client";
import { useDebouncedValue } from "./use-debounce-value";
import { useAbortableRequest } from "./use-abortable-request";
import { useQueryParamSync } from "./use-query-params-sync";

export const useSearch = (initialQuery = "", debounceMs = 300) => {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debounced = useDebouncedValue(query, debounceMs);
  useQueryParamSync("q", debounced, (external) => setQuery(external));
  const { nextController, isLatest, abort } = useAbortableRequest();
  useEffect(() => {
    console.log("search effect triggered:", debounced);
    if (!debounced.trim()) {
      abort();
      setResults([]);
      setLoading(false);
      setError(null);
      return;
    }
    const { id, signal } = nextController();
    setLoading(true);
    setError(null);
    (async () => {
      try {
        console.log("fetching search for:", debounced);
        const data = await fetchSearch(debounced, { signal });
        if (isLatest(id)) {
          setResults(data.items);
          setLoading(false);
        }
      } catch (e: any) {
        console.log("search error:", e);
        if (e?.name === "AbortError") return;
        if (isLatest(id)) {
          setError("Failed to load results. Try again.");
          setLoading(false);
        }
      }
    })();
  }, [debounced]);
  const onChange = (v: string) => setQuery(v);
  const onClear = () => setQuery("");

  return {
    query,
    results,
    loading,
    error,
    onChange,
    onClear,
  };
};
