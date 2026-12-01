import HomeIcon from "@mui/icons-material/Home";
import IconButton from "@mui/material/IconButton";
import { useTranslations } from "next-intl";

export default function HeaderActionHome() {
  const t = useTranslations("HeaderActionHome");

  return (
    <IconButton href="/">
      <HomeIcon width={16} height={16} aria-label={t("iconAriaLabel")} />
    </IconButton>
  );
}
