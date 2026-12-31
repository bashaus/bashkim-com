import { useEffect } from "react";
import { toast } from "react-toastify";

import { getCookiesAccepted } from "@/domains/cookies-page/actions/get-cookies-accepted";
import { setCookiesAccepted } from "@/domains/cookies-page/actions/set-cookies-accepted";
import CookiesToast from "@/domains/cookies-page/components/CookiesToast";

export function useCookiesToast() {
  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      const isCookiesAccepted = await getCookiesAccepted();
      if (controller.signal.aborted || isCookiesAccepted) return;

      toast(CookiesToast, {
        toastId: "cookies-notice",
        autoClose: false,
        closeOnClick: false,
        draggable: false,
        onClose: () => {
          setCookiesAccepted();
        },
      });
    })();

    return () => controller.abort();
  }, []);
}
