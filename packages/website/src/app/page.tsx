import { redirect, RedirectType } from "next/navigation";

import { determineLocale } from "@/i18n/determine-locale";
import { getPathname } from "@/i18n/navigation";
import { pathAsUrl } from "@/libraries/app/path-as-url";

export default async function RootPage() {
  const locale = await determineLocale();
  const homeUrl = pathAsUrl(getPathname({ href: "/", locale }));

  return redirect(homeUrl, RedirectType.replace);
}
