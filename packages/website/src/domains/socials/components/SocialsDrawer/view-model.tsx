import { useCallback, useState } from "react";

import { useRouter } from "@/i18n/navigation";

export const useSocialsDrawerViewModel = () => {
  const [open, setOpen] = useState(true);
  const router = useRouter();

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const handleExited = useCallback(() => {
    router.back();
  }, [router]);

  return {
    open,
    handleClose,
    handleExited,
  };
};
