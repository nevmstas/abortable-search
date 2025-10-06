export const buildQueryString = (
  params: URLSearchParams,
  updates: Record<string, string | undefined | null>,
) => {
  const p = new URLSearchParams(Array.from(params.entries()));
  Object.entries(updates).forEach(([k, v]) => {
    v ? p.set(k, v) : p.delete(k);
  });
  return p.toString();
};
