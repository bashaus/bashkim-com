import MenuStrapline from "@bashkim-com/design-system/MenuStrapline";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { ComponentType, PropsWithChildren } from "react";

import HeaderActionSiteSettings from "@/components/HeaderActionSiteSettings";
import { HeaderDesktopVariant } from "@/components/HeaderDesktop/interfaces";
import HeaderPrimary from "@/components/HeaderPrimary";
import HeaderSocial from "@/components/HeaderSocial";
import { useNavigation } from "@/domains/navigation/components/Navigation/context";
import { getPathname, Link } from "@/i18n/navigation";

import HeaderActionLocale from "../HeaderActionLocale";
import * as S from "./styles";

export type HeaderDesktopProps = Readonly<{
  variant: keyof HeaderDesktopVariant;
}>;

const variantComponent: Record<
  keyof HeaderDesktopVariant,
  ComponentType<
    PropsWithChildren<{
      "data-scroll-at-top": boolean;
    }>
  >
> = {
  base: S.BaseHeader,
  glass: S.GlassHeader,
};

export default function HeaderDesktop({ variant }: HeaderDesktopProps) {
  const locale = useLocale();
  const { navigationState } = useNavigation();
  const pathname = usePathname();
  const homePath = getPathname({ href: "/", locale });
  const isHomePath = pathname === homePath;

  const VariantComponent = variantComponent[variant];

  return (
    <VariantComponent data-scroll-at-top={navigationState.scrollAtTop}>
      <Container>
        <Toolbar disableGutters role="toolbar">
          <Box sx={{ flex: 1 }}>
            <Link href="/">
              <MenuStrapline animated={isHomePath} />
            </Link>
          </Box>

          <Stack direction="row">
            <HeaderPrimary />
            <HeaderSocial />
            <HeaderActionLocale />
            <HeaderActionSiteSettings />
          </Stack>
        </Toolbar>
      </Container>
    </VariantComponent>
  );
}
