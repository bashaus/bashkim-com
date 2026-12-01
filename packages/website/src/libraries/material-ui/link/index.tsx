import { ComponentProps, forwardRef } from "react";

import { Link as NextLink } from "@/i18n/navigation";

const MuiNextLink = forwardRef<
  HTMLAnchorElement,
  ComponentProps<typeof NextLink>
>(function MuiNextLink(props, ref) {
  return <NextLink ref={ref} {...props} />;
});

export default MuiNextLink;
