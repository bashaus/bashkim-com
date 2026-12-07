import { LinkProps } from "@mui/material/Link";
import { createTheme } from "@mui/material/styles";
import type { ComponentProps } from "react";

import { Link } from "@/i18n/navigation";

const LinkTheme = createTheme({
  components: {
    MuiLink: {
      defaultProps: {
        component: Link,
      } as LinkProps,
    },
  },
});

type NextIntlLinkProps = ComponentProps<typeof Link>;

declare module "@mui/material/Link" {
  interface LinkOwnProps {
    locale?: NextIntlLinkProps["locale"];
    prefetch?: NextIntlLinkProps["prefetch"];
    replace?: NextIntlLinkProps["replace"];
    scroll?: NextIntlLinkProps["scroll"];
  }
}

export default LinkTheme;
