import { useCallback, useEffect, useRef } from "react";

import { NavigationActionSetScrollAtTop } from "@/domains/navigation/components/Navigation/actions";
import { useNavigation } from "@/domains/navigation/components/Navigation/context";

import { HeaderIntersectionVariant } from "./interfaces";
import * as S from "./styles";

export type HeaderIntersectionProps = Readonly<{
  variant: keyof HeaderIntersectionVariant;
}>;

export default function HeaderIntersection({
  variant,
}: HeaderIntersectionProps) {
  const { navigationDispatch } = useNavigation();
  const ref = useRef<HTMLDivElement>(null);

  const processIntersectionEntries = useCallback(
    (entries: Array<IntersectionObserverEntry>): void => {
      entries.forEach((entry) =>
        navigationDispatch(
          NavigationActionSetScrollAtTop({
            scrollAtTop: entry.isIntersecting,
          }),
        ),
      );
    },
    [navigationDispatch],
  );

  useEffect(() => {
    const intersectionObserver = new IntersectionObserver(
      processIntersectionEntries,
    );

    if (ref.current) {
      intersectionObserver.observe(ref.current);
    }

    return () => {
      intersectionObserver.disconnect();
    };
  }, [processIntersectionEntries]);

  const VariantComponent = S.variantCompanyMap[variant];

  return <VariantComponent ref={ref} />;
}
