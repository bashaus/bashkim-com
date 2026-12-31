import Close from "@mui/icons-material/Close";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import { ToastContentProps } from "react-toastify";

import { setCookiesAccepted } from "@/domains/cookies-page/actions/set-cookies-accepted";
import CookiesVector from "@/domains/cookies-page/assets/cookies.svg";

export type CookiesToastProps = Readonly<ToastContentProps>;

export default function CookiesToast({ closeToast }: CookiesToastProps) {
  const acceptCookies = async () => {
    await setCookiesAccepted();
    closeToast();
  };

  return (
    <Card elevation={0} sx={{ maxWidth: 500, width: "100%" }}>
      <CardHeader
        avatar={
          <Box
            sx={{
              bgcolor: "#29e5d0",
              display: "flex",
              alignItems: "center",
              borderRadius: "50%",
              justifyContent: "center",
              width: 48,
              height: 48,
            }}
          >
            <CookiesVector width={28} height={28} color="#000" />
          </Box>
        }
        action={
          <IconButton
            aria-label="Close cookies notice"
            onClick={() => void acceptCookies()}
            size="small"
          >
            <Close />
          </IconButton>
        }
        title="This website uses cookies"
        slotProps={{ title: { variant: "subtitle1" } }}
        subheader={
          <>
            To provide core functionality and the best possible experience.{" "}
            <Link
              href="/cookies"
              onClick={async (event) => {
                event.preventDefault();
                const href = event.currentTarget.href;
                await setCookiesAccepted();
                closeToast();
                window.location.assign(href);
              }}
            >
              Cookie&nbsp;policy
            </Link>
            .
          </>
        }
      />
    </Card>
  );
}
