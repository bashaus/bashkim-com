import { UseEmblaCarouselType } from "embla-carousel-react";
import { createContext, use } from "react";

export type CarouselContextType = UseEmblaCarouselType | null;

export const CarouselContext = createContext<CarouselContextType>(null);
export const useCarousel = () => use(CarouselContext) ?? [];
