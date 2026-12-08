import { useCallback, useRef, useSyncExternalStore } from "react";

import { useCarousel } from "../CarouselProvider/context";

const EMPTY_SCROLL_SNAPS: Array<number> = [];

type UseCarouselPaginationType = {
  selectedIndex: number;
  scrollSnaps: Array<number>;
  onChange: (index: number) => void;
};

export const useCarouselPagination = (): UseCarouselPaginationType => {
  const [, emblaApi] = useCarousel();
  const snapsCacheRef = useRef<Array<number>>([]);

  const onChange = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  // Subscribe to Embla's external events
  const subscribe = useCallback(
    (callback: () => void) => {
      if (!emblaApi) return () => {};

      emblaApi.on("reInit", callback).on("select", callback);
      return () => {
        emblaApi.off("reInit", callback).off("select", callback);
      };
    },
    [emblaApi],
  );

  // Snapshot 1: Selected Index (primitive number, safe to return directly)
  const selectedIndex = useSyncExternalStore(
    subscribe,
    () => emblaApi?.selectedScrollSnap() ?? 0,
    () => 0,
  );

  // Snapshot 2: Scroll Snaps (array must be cached by reference so React doesn't infinitely loop)
  const scrollSnaps = useSyncExternalStore(
    subscribe,
    () => {
      if (!emblaApi) {
        return EMPTY_SCROLL_SNAPS;
      }

      const nextSnaps = emblaApi.scrollSnapList();
      const prevSnaps = snapsCacheRef.current;

      // Return the cached array reference if the values haven't changed
      if (
        prevSnaps.length === nextSnaps.length &&
        prevSnaps.every((val, i) => val === nextSnaps[i])
      ) {
        return prevSnaps;
      }

      snapsCacheRef.current = nextSnaps;
      return nextSnaps;
    },
    () => EMPTY_SCROLL_SNAPS,
  );

  return {
    selectedIndex,
    scrollSnaps,
    onChange,
  };
};
