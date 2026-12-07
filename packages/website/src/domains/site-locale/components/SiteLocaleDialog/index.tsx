import DialogCloseButton from "@bashkim-com/design-system/DialogCloseButton";
import LanguageIcon from "@mui/icons-material/Language";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MenuList from "@mui/material/MenuList";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useLocale, useTranslations } from "next-intl";
import { ComponentPropsWithoutRef } from "react";

import { localeDetails } from "@/i18n/locale";

import SiteLocaleButton from "../SiteLocaleButton";

export type SiteLocaleDialogProps = Readonly<{
  open: boolean;
  onClose: ComponentPropsWithoutRef<"button">["onClick"];
}>;

export default function SiteLocaleDialog({
  open,
  onClose,
}: SiteLocaleDialogProps) {
  const locale = useLocale();
  const t = useTranslations("SiteLocaleDialog");

  return (
    <Dialog open={open} onClose={onClose} sx={{ maxWidth: "xs" }} fullWidth>
      <DialogTitle>
        <Stack direction="row" sx={{ alignItems: "center" }} spacing={1.5}>
          <LanguageIcon />
          <Typography variant="h6" component="span">
            {t("dialogTitle")}
          </Typography>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <MenuList>
          {Object.values(localeDetails).map((availalbleLocaleDetail) => (
            <SiteLocaleButton
              englishName={availalbleLocaleDetail.englishName}
              localeName={availalbleLocaleDetail.localeName}
              locale={availalbleLocaleDetail.locale}
              selected={locale === availalbleLocaleDetail.locale}
              key={availalbleLocaleDetail.locale}
            />
          ))}
        </MenuList>
      </DialogContent>

      <DialogActions>
        <DialogCloseButton onClick={onClose}>
          {t("closeButtonLabel")}
        </DialogCloseButton>
      </DialogActions>
    </Dialog>
  );
}
