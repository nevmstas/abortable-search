import { redirect } from "next/navigation";

export default function Index({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const query = searchParams.q;
  const redirectUrl = query ? `/search?q=${encodeURIComponent(String(query))}` : "/search";
  redirect(redirectUrl);
}
