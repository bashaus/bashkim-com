import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { ReactNode } from "react";

export type HeaderIconButtonProps = Readonly<
  IconButtonProps & {
    tooltipTitle: ReactNode;
  }
>;

export default function HeaderIconButton({
  tooltipTitle,
  children,
  ...restProps
}: HeaderIconButtonProps) {
  return (
    <Tooltip title={tooltipTitle} arrow placement="bottom">
      <IconButton
        sx={{ color: "currentColor", width: 46, height: 46 }}
        {...restProps}
      >
        {children}
      </IconButton>
    </Tooltip>
  );
}
