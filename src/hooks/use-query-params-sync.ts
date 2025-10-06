"use client";
import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { buildQueryString } from "@/lib/url";
export const useQueryParamSync = (
  key: string,
  value: string,
  onExternalChange: (v: string) => void,
) => {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    onExternalChange(params.get(key) ?? "");
  }, [params.get(key)]);

  useEffect(() => {
    const qs = buildQueryString(params, { [key]: value || null });
    router.replace(`${pathname}?${qs}`);
  }, [key, value, params, pathname, router]);
};
