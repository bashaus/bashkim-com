import { MotionProps, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useScrollLock } from "../../scroll-lock/ScrollLockContainer/context";
import * as S from "./styles";

export type DeviceViewportProps = Readonly<MotionProps>;

export default function DeviceViewport({
  children,
  ...restProps
}: DeviceViewportProps) {
  const { scrollYProgress } = useScrollLock();

  const figureRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const [scrollRangeRatio, setScrollRangeRatio] = useState(0);

  useEffect(() => {
    const figureEl = figureRef.current;
    const viewportEl = viewportRef.current;
    if (!figureEl || !viewportEl) return;

    const calculateRatio = () => {
      const figureHeight = figureEl.getBoundingClientRect().height;
      const viewportHeight = viewportEl.getBoundingClientRect().height;

      if (figureHeight > 0) {
        const ratio = Math.max(
          0,
          (figureHeight - viewportHeight) / figureHeight,
        );
        setScrollRangeRatio(ratio);
      }
    };

    calculateRatio();

    const observer = new ResizeObserver(calculateRatio);
    observer.observe(figureEl);
    observer.observe(viewportEl);

    return () => observer.disconnect();
  }, []);

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${-scrollRangeRatio * 100}%`],
  );

  return (
    <S.Viewport ref={viewportRef} {...restProps}>
      <S.Figure ref={figureRef} style={{ y }}>
        {children}
      </S.Figure>
    </S.Viewport>
  );
}
