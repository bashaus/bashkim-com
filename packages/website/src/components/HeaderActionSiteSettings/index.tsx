import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";

import SiteSettingsDialog from "@/domains/site-settings/components/SiteSettingsDialog";

import HeaderIconButton from "../HeaderIconButton";

export default function HeaderActionSiteSettings() {
  const t = useTranslations("HeaderActionSiteSettings");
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
        tooltipTitle={t("siteSettingsTooltipLabel")}
        onClick={handleSignifierClick}
      >
        <SettingsOutlinedIcon sx={{ color: "inherit" }} />
      </HeaderIconButton>

      <SiteSettingsDialog open={open} onClose={handleClose} />
    </>
  );
}
