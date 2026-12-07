import { faker } from "@faker-js/faker";
import { Factory } from "fishery";

import { caseStudyPageModelFactory } from "../../factories";
import {
  PortfolioCategorySliceTypeFieldFragment,
  PortfolioCategorySliceTypeFragment,
  PortfolioCategorySliceTypePrimaryFragment,
} from "../../gql/graphql";
import { prismicHeading2Factory } from "../../prismic/heading/factory";
import { prismicParagraphFactory } from "../../prismic/paragraph/factory";

export const portfolioCategorySliceFieldFactory =
  Factory.define<PortfolioCategorySliceTypeFieldFragment>(
    ({ associations }) => {
      return {
        __typename:
          "Portfolio_pagePortfolio_categoriesPortfoliocategoryslicetypeFields",
        portfolio_category_case_study:
          associations.portfolio_category_case_study ??
          caseStudyPageModelFactory.build(),
      };
    },
  );

export const portfolioCategorySlicePrimaryFactory =
  Factory.define<PortfolioCategorySliceTypePrimaryFragment>(() => {
    return {
      __typename:
        "Portfolio_pagePortfolio_categoriesPortfoliocategoryslicetypePrimary",
      portfolio_category_slug: faker.lorem.slug(3),
      portfolio_category_title: [prismicHeading2Factory.build()],
      portfolio_category_description: [prismicParagraphFactory.build()],
    };
  });

export const portfolioCategorySliceFactory =
  Factory.define<PortfolioCategorySliceTypeFragment>(({ associations }) => {
    return {
      __typename:
        "Portfolio_pagePortfolio_categoriesPortfoliocategoryslicetype",
      type: "PortfolioCategorySliceType",
      primary:
        associations.primary ?? portfolioCategorySlicePrimaryFactory.build(),
      fields:
        associations.fields ?? portfolioCategorySliceFieldFactory.buildList(6),
    };
  });
