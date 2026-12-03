import LanguageIcon from "@mui/icons-material/Language";
import { useTranslations } from "next-intl";
import { useCallback, useRef, useState } from "react";

import SiteLocaleDialog from "@/domains/site-locale/components/SiteLocaleDialog";

import HeaderIconButton from "../HeaderIconButton";

export default function HeaderActionLocale() {
  const iconRef = useRef(null);
  const t = useTranslations("HeaderActionLocale");
  const [open, setOpen] = useState<boolean>(false);

  const handleSignifierClick = useCallback(() => {
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <>
      <HeaderIconButton
        ref={iconRef}
        tooltipTitle={t("translateTooltipLabel")}
        onClick={handleSignifierClick}
      >
        <LanguageIcon />
      </HeaderIconButton>

      <SiteLocaleDialog open={open} onClose={handleClose} />
    </>
  );
}
