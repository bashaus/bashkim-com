import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  MetaModelFragmentDoc,
  SitemapPortfolioPageModelFragment,
} from "../../gql/graphql";
import { prismicMetaFactory } from "../../prismic/meta/factory";

export const sitemapPortfolioPageModelFactory =
  Factory.define<SitemapPortfolioPageModelFragment>(() => {
    return {
      __typename: "Portfolio_page",
      _meta: makeFragmentData(
        prismicMetaFactory.build({
          type: "portfolio_page",
          uid: "portfolio-page",
        }),
        MetaModelFragmentDoc,
      ),
      sitemap_changefreq: "monthly",
      sitemap_priority: "0.5",
    };
  });
