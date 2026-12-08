import { Children, PropsWithChildren } from "react";

import { useCarousel } from "../CarouselProvider/context";
import * as S from "./styles";

export type CarouselViewportProps = Readonly<PropsWithChildren>;

export default function CarouselViewport({ children }: CarouselViewportProps) {
  const [emblaRef] = useCarousel();
  // eslint-disable-next-line @eslint-react/no-children-map
  const slides = Children.map(children, (child) => <S.Slide>{child}</S.Slide>);

  return (
    <S.Viewport ref={emblaRef}>
      <S.Container>{slides}</S.Container>
    </S.Viewport>
  );
}
