import { LinkProps } from "@mui/material/Link";
import { createTheme } from "@mui/material/styles";
import type { ComponentProps } from "react";

import type { Link as NextIntlLink } from "@/i18n/navigation";
import MuiNextLink from "@/libraries/material-ui/link";

const LinkTheme = createTheme({
  components: {
    MuiLink: {
      defaultProps: {
        component: MuiNextLink,
      } as LinkProps,
    },
  },
});

type NextIntlLinkProps = ComponentProps<typeof NextIntlLink>;

declare module "@mui/material/Link" {
  interface LinkOwnProps {
    locale?: NextIntlLinkProps["locale"];
    prefetch?: NextIntlLinkProps["prefetch"];
    replace?: NextIntlLinkProps["replace"];
    scroll?: NextIntlLinkProps["scroll"];
  }
}

export default LinkTheme;
