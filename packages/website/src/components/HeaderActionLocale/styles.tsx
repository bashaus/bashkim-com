import MuiChip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";

export const Chip = styled(MuiChip)(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    "& .MuiChip-icon": {
      display: "none",
    },

    "& .MuiChip-label": {
      mr: 0,
      ml: 0,
    },
  },
}));
