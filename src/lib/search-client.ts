import type { SearchItem } from "@/types/search";

export const fetchSearch = async (
  q: string,
  opts?: { signal?: AbortSignal }
): Promise<{ items: SearchItem[] }> => {
  const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, {
    signal: opts?.signal,
  });
  if (!res.ok) throw new Error("Search failed");
  return res.json();
};
