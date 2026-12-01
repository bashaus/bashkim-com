import Stack from "@mui/material/Stack";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

import { getPathname } from "@/i18n/navigation";

import * as S from "./styles";

export default function HeaderPrimary() {
  const locale = useLocale();
  const t = useTranslations("HeaderPrimary");

  const pathname = usePathname();

  const portfolioPath = getPathname({ href: "/portfolio", locale });
  const isPortfolioPath = pathname.startsWith(portfolioPath);

  const aboutPath = getPathname({ href: "/about", locale });
  const isAboutPath = pathname.startsWith(aboutPath);

  const sourcePath = getPathname({ href: "/source", locale });
  const isSourcePath = pathname.startsWith(sourcePath);

  return (
    <Stack direction="row" role="menu">
      <S.PortfolioButton
        variant="navigation"
        href="/portfolio"
        aria-current={isPortfolioPath ? "location" : undefined}
        role="menuitem"
      >
        <span data-label>{t("portfolioButtonLabel")}</span>
      </S.PortfolioButton>

      <S.AboutButton
        variant="navigation"
        href="/about"
        aria-current={isAboutPath ? "location" : undefined}
        role="menuitem"
      >
        <span data-label>{t("aboutButtonLabel")}</span>
      </S.AboutButton>

      <S.SourceButton
        variant="navigation"
        href="/source"
        aria-current={isSourcePath ? "location" : undefined}
        role="menuitem"
      >
        <span data-label>{t("sourceButtonLabel")}</span>
      </S.SourceButton>
    </Stack>
  );
}
