import {
  GitHubVector,
  LinkedInOutlinedVector,
  MediumVector,
  StackOverflowVector,
} from "@bashkim-com/design-system/SocialsAssets";
import Stack from "@mui/material/Stack";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import HeaderIconButton from "../HeaderIconButton";

export default function HeaderSocial() {
  const t = useTranslations("HeaderSocial");

  return (
    <Stack direction="row">
      <Link href="/socials/github">
        <HeaderIconButton tooltipTitle={t("gitHubTooltipLabel")}>
          <GitHubVector width={30} height={30} />
        </HeaderIconButton>
      </Link>

      <Link href="/socials/medium">
        <HeaderIconButton tooltipTitle={t("mediumTooltipLabel")}>
          <MediumVector width={30} height={30} />
        </HeaderIconButton>
      </Link>

      <Link href="/socials/linked-in">
        <HeaderIconButton tooltipTitle={t("linkedInTooltipLabel")}>
          <LinkedInOutlinedVector width={30} height={30} />
        </HeaderIconButton>
      </Link>

      <Link href="/socials/stack-overflow">
        <HeaderIconButton tooltipTitle={t("stackOverflowTooltipLabel")}>
          <StackOverflowVector width={30} height={30} />
        </HeaderIconButton>
      </Link>
    </Stack>
  );
}
