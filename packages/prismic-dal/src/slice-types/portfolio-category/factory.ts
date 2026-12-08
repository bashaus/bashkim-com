import { faker } from "@faker-js/faker";
import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  CaseStudyDetailsModelFragment,
  CaseStudyDetailsModelFragmentDoc,
  PortfolioCategorySliceTypeFieldFragment,
  PortfolioCategorySliceTypeFieldFragmentDoc,
  PortfolioCategorySliceTypeFragment,
  PortfolioCategorySliceTypePrimaryFragment,
  PortfolioCategorySliceTypePrimaryFragmentDoc,
} from "../../gql/graphql";
import { prismicHeading2Factory } from "../../prismic/heading/factory";
import { prismicImageIconFactory } from "../../prismic/image/factory";
import { prismicParagraphFactory } from "../../prismic/paragraph/factory";

export const portfolioCategorySliceFieldFactory =
  Factory.define<PortfolioCategorySliceTypeFieldFragment>(
    ({ associations }) => {
      const caseStudyDetails: CaseStudyDetailsModelFragment = {
        __typename: "Case_study",
        _meta: {
          id: faker.string.alphanumeric(16),
          uid: faker.lorem.slug(),
        },
        meta_title: faker.lorem.words(3),
        meta_description: faker.lorem.sentence(),
        image_icon: prismicImageIconFactory.build(),
      };

      return {
        __typename:
          "Portfolio_pagePortfolio_categoriesPortfoliocategoryslicetypeFields",
        portfolio_category_case_study:
          associations.portfolio_category_case_study ??
          makeFragmentData(caseStudyDetails, CaseStudyDetailsModelFragmentDoc),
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
        associations.primary ??
        makeFragmentData(
          portfolioCategorySlicePrimaryFactory.build(),
          PortfolioCategorySliceTypePrimaryFragmentDoc,
        ),
      fields:
        associations.fields ??
        portfolioCategorySliceFieldFactory
          .buildList(6)
          .map((data) =>
            makeFragmentData(data, PortfolioCategorySliceTypeFieldFragmentDoc),
          ),
    };
  });
