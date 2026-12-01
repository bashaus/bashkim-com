import {
  GitHubVector,
  LinkedInOutlinedVector,
  MediumVector,
  StackOverflowVector,
} from "@bashkim-com/design-system/SocialsAssets";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export default function HeaderSocial() {
  const t = useTranslations("HeaderSocial");

  return (
    <Stack direction="row">
      <Link href="/socials/github">
        <Tooltip title={t("gitHubTooltipLabel")} arrow placement="bottom">
          <IconButton sx={{ color: "currentColor" }}>
            <GitHubVector width={30} height={30} />
          </IconButton>
        </Tooltip>
      </Link>

      <Link href="/socials/medium">
        <Tooltip title={t("mediumTooltipLabel")} arrow placement="bottom">
          <IconButton sx={{ color: "currentColor" }}>
            <MediumVector width={30} height={30} />
          </IconButton>
        </Tooltip>
      </Link>

      <Link href="/socials/linked-in">
        <Tooltip title={t("linkedInTooltipLabel")} arrow placement="bottom">
          <IconButton sx={{ color: "currentColor" }}>
            <LinkedInOutlinedVector width={30} height={30} />
          </IconButton>
        </Tooltip>
      </Link>

      <Link href="/socials/stack-overflow">
        <Tooltip
          title={t("stackOverflowTooltipLabel")}
          arrow
          placement="bottom"
        >
          <IconButton sx={{ color: "currentColor" }}>
            <StackOverflowVector width={30} height={30} />
          </IconButton>
        </Tooltip>
      </Link>
    </Stack>
  );
}
