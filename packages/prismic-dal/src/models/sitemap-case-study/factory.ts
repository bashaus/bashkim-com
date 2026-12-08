import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  MetaModelFragmentDoc,
  SitemapCaseStudyModelFragment,
} from "../../gql/graphql";
import { prismicMetaFactory } from "../../prismic/meta/factory";

export const sitemapCaseStudyModelFactory =
  Factory.define<SitemapCaseStudyModelFragment>(({ sequence }) => {
    return {
      __typename: "Case_study",
      _meta: makeFragmentData(
        prismicMetaFactory.build({
          type: "case_study",
          uid: `case-study-${sequence}`,
        }),
        MetaModelFragmentDoc,
      ),
      sitemap_changefreq: "monthly",
      sitemap_priority: "0.5",
    };
  });
