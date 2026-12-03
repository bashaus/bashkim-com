import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ReactNode, startTransition, useCallback } from "react";

import { Locale } from "@/i18n/locale";
import { useRouter } from "@/i18n/navigation";

export type SiteLocaleButtonProps = Readonly<{
  locale: Locale;
  localeName: ReactNode;
  englishName: ReactNode;
  selected: boolean;
}>;

export default function SiteLocaleButton({
  locale,
  localeName,
  englishName,
  selected,
}: SiteLocaleButtonProps) {
  const router = useRouter();
  const RadioButtonIcon = selected
    ? RadioButtonCheckedIcon
    : RadioButtonUncheckedIcon;

  const handleClick = useCallback(() => {
    startTransition(() => {
      router.push({ pathname: "/" }, { locale });
      router.refresh();
    });
  }, [locale, router]);

  return (
    <ListItemButton selected={selected} onClick={handleClick}>
      <ListItemIcon>
        <RadioButtonIcon />
      </ListItemIcon>

      <Stack>
        <Typography variant="h6">{localeName}</Typography>
        <Typography color="textSecondary">{englishName}</Typography>
      </Stack>
    </ListItemButton>
  );
}
