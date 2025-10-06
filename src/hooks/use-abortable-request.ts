import { useRef } from "react";
export const useAbortableRequest = () => {
  const activeReqId = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const nextController = () => {
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    const id = ++activeReqId.current;
    return { id, signal: ac.signal };
  };
  const isLatest = (id: number) => {
    return id === activeReqId.current;
  };
  return { nextController, isLatest, abort: () => abortRef.current?.abort() };
};
