import { redirect, RedirectType } from "next/navigation";

import { getPathname } from "@/i18n/navigation";
import { determineLocale } from "@/i18n/locale/source/determine";
import { pathAsUrl } from "@/libraries/app/path-as-url";

export default async function RootPage() {
  const locale = await determineLocale();
  const homeUrl = pathAsUrl(getPathname({ href: "/", locale }));

  return redirect(homeUrl, RedirectType.replace);
}
