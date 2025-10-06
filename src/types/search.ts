export type SearchItem = {
  id: string;
  title: string;
  description: string;
  url?: string;
};

export type SearchResponse = { items: SearchItem[] };
