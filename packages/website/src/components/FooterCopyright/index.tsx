import CodeIcon from "@mui/icons-material/Code";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";

export default function FooterCopyright() {
  const t = useTranslations("FooterCopyright");

  return (
    <Container aria-label="Copyright, Two-Thousand-and-Eight to Two-Thousand-and-Twenty-Seven, Bashkim Isai. All rights reserved.">
      <Stack direction="row" sx={{ alignItems: "center" }}>
        <Box sx={{ flex: 1 }}>
          <Typography aria-hidden="true" sx={{ fontSize: "smaller" }}>
            &copy;{" "}
            <Tooltip title="2008" arrow>
              <time dateTime="2008">MMVIII</time>
            </Tooltip>
            -
            <Tooltip title="2027" arrow>
              <time dateTime="2027">MMXXVII</time>
            </Tooltip>
            , Bashkim&nbsp;Isai.
          </Typography>
        </Box>

        <Box sx={{ marginLeft: 2 }}>
          <Button
            href="/source"
            size="small"
            startIcon={<CodeIcon />}
            sx={{ color: "currentColor" }}
          >
            {t("siteSourceButtonLabel")}
          </Button>
        </Box>
      </Stack>
    </Container>
  );
}
