import DialogCloseButton from "@bashkim-com/design-system/DialogCloseButton";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";
import { ComponentPropsWithoutRef } from "react";

import SiteSettingsAppearance from "@/domains/site-settings/components/SiteSettingsAppearance";
import SiteSettingsGridLines from "@/domains/site-settings/components/SiteSettingsGridLines";

export type SiteSettingsDialogProps = Readonly<{
  open: boolean;
  onClose: ComponentPropsWithoutRef<"button">["onClick"];
}>;

export default function SiteSettingsDialog({
  open,
  onClose,
}: SiteSettingsDialogProps) {
  const t = useTranslations("SiteSettingsDialog");

  return (
    <Dialog open={open} onClose={onClose} sx={{ maxWidth: "xs" }} fullWidth>
      <DialogTitle>{t("dialogTitle")}</DialogTitle>

      <DialogContent>
        <Stack spacing={2}>
          <Box>
            <Typography variant="subtitle1" gutterBottom>
              {t("appearanceLabel")}
            </Typography>
            <SiteSettingsAppearance />
          </Box>

          <Box>
            <Typography variant="subtitle1" gutterBottom>
              {t("gridLinesLabel")}
            </Typography>
            <SiteSettingsGridLines />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <DialogCloseButton onClick={onClose}>
          {t("closeButtonLabel")}
        </DialogCloseButton>
      </DialogActions>
    </Dialog>
  );
}
