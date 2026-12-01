import { Route } from "@prismicio/client";

import { getPathname } from "@/i18n/navigation";

import { prismicLocaleLanguages } from "./languages";

export const prismicRoutes: Array<Route> = [
  ...Object.entries(prismicLocaleLanguages).map(([lang, locale]) => ({
    type: "case_study",
    lang,
    path: getPathname({
      href: {
        pathname: "/portfolio/[caseStudySlug]",
        params: { caseStudySlug: ":uid" },
      },
      locale,
    }),
  })),
];
