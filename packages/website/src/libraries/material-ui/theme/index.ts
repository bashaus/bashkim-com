import { theme as siteMuiTheme } from "@bashkim-com/design-system/material-ui";
import { createTheme } from "@mui/material/styles";
import deepmerge from "@mui/utils/deepmerge";

import MuiButtonBaseTheme from "@/libraries/material-ui/components/MuiButtonBase";
import MuiLinkTheme from "@/libraries/material-ui/components/MuiLink";

const nextMuiTheme = createTheme({
  components: {
    MuiButtonBase: MuiButtonBaseTheme.components?.MuiButtonBase,
    MuiLink: MuiLinkTheme.components?.MuiLink,
  },
});

const theme = createTheme(deepmerge(nextMuiTheme, siteMuiTheme));

export default theme;
