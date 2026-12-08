import { HttpResponse } from "msw/http";

import { makeFragmentData } from "../../fragment-data";
import {
  GetSitemapPagesQuery,
  SitemapHomePageModelFragmentDoc,
  SitemapPortfolioPageModelFragmentDoc,
} from "../../gql/graphql";
import { prismicLink } from "../../mock/link";
import { sitemapHomePageModelFactory } from "../../models/sitemap-home-page/factory";
import { sitemapPortfolioPageModelFactory } from "../../models/sitemap-portfolio-page/factory";

export const getSitemapPagesHandler = prismicLink.query<GetSitemapPagesQuery>(
  "GetSitemapPages",
  () =>
    HttpResponse.json({
      data: {
        homePage: {
          edges: [
            {
              node: makeFragmentData(
                sitemapHomePageModelFactory.build(),
                SitemapHomePageModelFragmentDoc,
              ),
            },
          ],
        },

        portfolioPage: {
          edges: [
            {
              node: makeFragmentData(
                sitemapPortfolioPageModelFactory.build(),
                SitemapPortfolioPageModelFragmentDoc,
              ),
            },
          ],
        },
      },
    }),
);
