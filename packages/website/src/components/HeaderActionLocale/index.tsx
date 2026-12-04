import LanguageIcon from "@mui/icons-material/Language";
import Tooltip from "@mui/material/Tooltip";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import SiteLocaleDialog from "@/domains/site-locale/components/SiteLocaleDialog";

import * as S from "./styles";

export default function HeaderActionLocale() {
  const locale = useLocale();

  const t = useTranslations("HeaderActionLocale");
  const [open, setOpen] = useState<boolean>(false);

  const handleSignifierClick = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Tooltip title={t("translateTooltipLabel")}>
        <S.Chip
          color="info"
          onClick={handleSignifierClick}
          icon={<LanguageIcon />}
          label={locale.toUpperCase()}
        />
      </Tooltip>

      <SiteLocaleDialog open={open} onClose={handleClose} />
    </>
  );
}
