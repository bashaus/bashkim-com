import { LinkResolverFunction } from "@prismicio/client";

import { getPathname } from "@/i18n/navigation";
import { prismicLocaleLanguages } from "@/libraries/prismic/languages";

const linkResolver: LinkResolverFunction = (doc) => {
  if (doc.type === "case_study") {
    return getPathname({
      href: {
        pathname: "/portfolio/[caseStudySlug]",
        params: {
          caseStudySlug: doc.uid ?? "",
        },
      },
      locale: prismicLocaleLanguages[doc.lang],
    });
  }

  return null;
};

export default linkResolver;
