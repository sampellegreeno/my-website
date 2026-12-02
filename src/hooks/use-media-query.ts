import { useCallback, useSyncExternalStore } from "react";

// Matches the site's single-column breakpoint in single-screen.css and collection-views.css.
export const MOBILE_QUERY = "(max-width: 760px)";

const matches = (query: string) => typeof window !== "undefined" && Boolean(window.matchMedia?.(query).matches);

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback((onChange: () => void) => {
    const list = window.matchMedia?.(query);
    list?.addEventListener?.("change", onChange);
    return () => list?.removeEventListener?.("change", onChange);
  }, [query]);
  return useSyncExternalStore(subscribe, () => matches(query), () => matches(query));
}
