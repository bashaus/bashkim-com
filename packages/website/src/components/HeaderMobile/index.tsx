import { useTranslations } from "next-intl";
import { ReactNode } from "react";

import HeaderPrimary from "@/components/HeaderPrimary";
import HeaderSocial from "@/components/HeaderSocial";

import HeaderActionLocale from "../HeaderActionLocale";
import * as S from "./styles";

export type HeaderMobileProps = Readonly<{
  backButton?: ReactNode;
}>;

export default function HeaderMobile({ backButton }: HeaderMobileProps) {
  const t = useTranslations("HeaderMobile");

  return (
    <S.Container role="toolbar">
      <S.PrimaryToolbar disableGutters>
        <S.PrimaryAction>{backButton}</S.PrimaryAction>

        <S.SiteTitle>
          <S.SiteName>{t("siteName")}</S.SiteName>
          <S.SiteDescription>{t("siteDescription")}</S.SiteDescription>
        </S.SiteTitle>

        <S.PrimaryAction>
          <HeaderActionLocale />
        </S.PrimaryAction>
      </S.PrimaryToolbar>

      <S.SecondaryToolbarBox>
        <S.SecondaryToolbar direction="row">
          <HeaderPrimary />
          <HeaderSocial />
        </S.SecondaryToolbar>
      </S.SecondaryToolbarBox>
    </S.Container>
  );
}
