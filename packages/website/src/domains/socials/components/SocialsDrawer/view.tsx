import DialogCloseButton from "@bashkim-com/design-system/DialogCloseButton";
import DialogActions from "@mui/material/DialogActions";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import { useTranslations } from "next-intl";
import { PropsWithChildren } from "react";

import { useSocialsDrawerViewModel } from "./view-model";

export type SocialsDrawerViewProps = Readonly<
  PropsWithChildren<{
    viewModel: ReturnType<typeof useSocialsDrawerViewModel>;
  }>
>;

export default function SocialsDrawerView({
  children,
  viewModel,
}: SocialsDrawerViewProps) {
  const { open, handleClose, handleExited } = viewModel;
  const t = useTranslations("SocialsDrawerView");

  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={handleClose}
      slotProps={{
        transition: {
          appear: true,
          onExited: handleExited,
        },
      }}
      onTransitionExited={handleExited}
    >
      {children}

      <Divider />
      <DialogActions>
        <DialogCloseButton onClick={handleClose}>
          {t("closeButtonLabel")}
        </DialogCloseButton>
      </DialogActions>
    </Drawer>
  );
}
