import { graphql } from "../../gql";

export const SitemapCaseStudyModel = graphql(`
  fragment SitemapCaseStudyModel on Case_study {
    __typename
    _meta {
      ...MetaModel
    }

    sitemap_changefreq
    sitemap_priority
  }
`);
