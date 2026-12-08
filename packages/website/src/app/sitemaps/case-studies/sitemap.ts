import {
  getFragmentData,
  GetSitemapCaseStudies,
  MetaModelFragmentDoc,
  SitemapCaseStudyModel,
} from "@bashkim-com/prismic-dal";
import { MetadataRoute } from "next";

import { locales } from "@/i18n/locale";
import { getPathname } from "@/i18n/navigation";
import { sitemapFileSchema } from "@/libraries/app/sitemap";
import { apolloClient } from "@/libraries/prismic/client";

export default async function CaseStudiesSitemapProps(): Promise<MetadataRoute.Sitemap> {
  const urlset: MetadataRoute.Sitemap = [];

  const getSitemapCaseStudiesResult = await apolloClient.query({
    query: GetSitemapCaseStudies,
  });

  const edges = getSitemapCaseStudiesResult.data?.caseStudies.edges ?? [];
  for (const edge of edges) {
    const caseStudyRef = edge?.node;
    if (!caseStudyRef) {
      continue;
    }
    const caseStudy = getFragmentData(SitemapCaseStudyModel, caseStudyRef);
    const meta = getFragmentData(MetaModelFragmentDoc, caseStudy._meta);

    urlset.push(
      await sitemapFileSchema.parseAsync({
        paths: Object.fromEntries(
          locales.map((locale) => [
            locale,
            getPathname({
              href: {
                pathname: "/portfolio/[caseStudySlug]",
                params: {
                  caseStudySlug: meta.uid ?? "",
                },
              },
              locale,
            }),
          ]),
        ),

        lastModified: meta.lastPublicationDate,
        changeFrequency: caseStudy.sitemap_changefreq,
        priority: caseStudy.sitemap_priority,
      }),
    );
  }

  return urlset;
}
