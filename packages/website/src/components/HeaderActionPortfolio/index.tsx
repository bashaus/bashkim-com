import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import IconButton from "@mui/material/IconButton";
import { useTranslations } from "next-intl";

export default function HeaderActionPortfolio() {
  const t = useTranslations("HeaderActionPortfolio");

  return (
    <IconButton href="/portfolio">
      <ChevronLeftIcon width={16} height={16} aria-label={t("iconAriaLabel")} />
    </IconButton>
  );
}
