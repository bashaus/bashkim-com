import { defineRouting } from "next-intl/routing";

import { Locale } from "./locale";

export const routing = defineRouting({
  locales: Object.values(Locale),
  defaultLocale: Locale.EN,
  pathnames: {
    "/": "/",
    "/about": "/about",
    "/cookies": "/cookies",
    "/source": "/source",
    "/portfolio": "/portfolio",
    "/portfolio/[caseStudySlug]": "/portfolio/[caseStudySlug]",
    "/socials": "/socials",
    "/socials/github": "/socials/github",
    "/socials/medium": "/socials/medium",
    "/socials/linked-in": "/socials/linked-in",
    "/socials/stack-overflow": "/socials/stack-overflow",
  },
});
