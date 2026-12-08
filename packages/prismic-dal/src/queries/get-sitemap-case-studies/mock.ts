import { HttpResponse } from "msw/http";

import { makeFragmentData } from "../../fragment-data";
import {
  GetSitemapCaseStudiesQuery,
  SitemapCaseStudyModelFragmentDoc,
} from "../../gql/graphql";
import { prismicLink } from "../../mock/link";
import { sitemapCaseStudyModelFactory } from "../../models/sitemap-case-study/factory";

export const getSitemapCaseStudiesHandler =
  prismicLink.query<GetSitemapCaseStudiesQuery>("GetSitemapCaseStudies", () =>
    HttpResponse.json({
      data: {
        caseStudies: {
          edges: [
            {
              node: makeFragmentData(
                sitemapCaseStudyModelFactory.build(),
                SitemapCaseStudyModelFragmentDoc,
              ),
            },
          ],
        },
      },
    }),
  );
