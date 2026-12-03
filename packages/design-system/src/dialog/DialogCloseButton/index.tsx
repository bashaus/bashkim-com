import CloseIcon from "@mui/icons-material/Close";
import Button, { ButtonProps } from "@mui/material/Button";

export type DialogCloseButtonProps = Readonly<
  Omit<ButtonProps, "startIcon" | "endIcon">
>;

export default function DialogCloseButton({
  children,
  ...restProps
}: DialogCloseButtonProps) {
  return (
    <Button
      startIcon={<CloseIcon sx={{ width: 16, height: 16 }} />}
      {...restProps}
    >
      {children}
    </Button>
  );
}
