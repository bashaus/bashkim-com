import { useCallback, useSyncExternalStore } from "react";

import { useCarousel } from "../CarouselProvider/context";

type UsePrevNextButtonsType = {
  prevDisabled: boolean;
  nextDisabled: boolean;
  onPrev: () => void;
  onNext: () => void;
};

export const useCarouselButtons = (): UsePrevNextButtonsType => {
  const [, emblaApi] = useCarousel();

  const onPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const onNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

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

  const prevDisabled = useSyncExternalStore(
    subscribe,
    () => !(emblaApi?.canScrollPrev() ?? false),
    () => true,
  );

  const nextDisabled = useSyncExternalStore(
    subscribe,
    () => !(emblaApi?.canScrollNext() ?? false),
    () => true,
  );

  return {
    prevDisabled,
    nextDisabled,
    onPrev,
    onNext,
  };
};
