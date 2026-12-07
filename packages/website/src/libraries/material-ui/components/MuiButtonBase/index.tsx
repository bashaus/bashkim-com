import { createTheme } from "@mui/material/styles";

import { Link } from "@/i18n/navigation";

const MuiButtonBaseTheme = createTheme({
  components: {
    MuiButtonBase: {
      defaultProps: {
        LinkComponent: Link,
      },
    },
  },
});

export default MuiButtonBaseTheme;
