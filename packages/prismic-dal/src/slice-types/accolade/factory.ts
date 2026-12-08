import { faker } from "@faker-js/faker";
import { Factory } from "fishery";

import { prismicLinkableFactory } from "../../factories";
import { makeFragmentData } from "../../fragment-data";
import {
  AccoladeSliceTypeFieldFragment,
  AccoladeSliceTypeFieldFragmentDoc,
  AccoladeSliceTypeFragment,
  AccoladeSliceTypePrimaryFragment,
  AccoladeSliceTypePrimaryFragmentDoc,
  PrismicLinkableFragmentDoc,
} from "../../gql/graphql";
import { prismicDateFactory } from "../../prismic/date/factory";
import { prismicHeading3Factory } from "../../prismic/heading/factory";
import { prismicParagraphFactory } from "../../prismic/paragraph/factory";

const places = ["gold", "silver", "bronze", "honour", "shortlist"];

export const accoladeSliceFieldFactory =
  Factory.define<AccoladeSliceTypeFieldFragment>(({ params }) => {
    const {
      accolade_slice_type_award_place = faker.helpers.arrayElement(places),
    } = params;

    return {
      __typename: "Case_studyAccoladesAccoladeslicetypeFields",
      accolade_slice_type_award_place,
      accolade_slice_type_award_link: makeFragmentData(
        prismicLinkableFactory.build(),
        PrismicLinkableFragmentDoc,
      ),
      accolade_slice_type_award_category: [
        prismicParagraphFactory.build({
          text: `Award - ${accolade_slice_type_award_place}`,
        }),
      ],
    };
  });

export const accoladeSlicePrimaryFactory =
  Factory.define<AccoladeSliceTypePrimaryFragment>(() => {
    return {
      __typename: "Case_studyAccoladesAccoladeslicetypePrimary",
      accolade_slice_type_description: [prismicParagraphFactory.build()],
      accolade_slice_type_date: prismicDateFactory.build(),
      accolade_slice_type_issuer: [
        prismicHeading3Factory.build({ text: faker.company.name() }),
      ],
    };
  });

export const accoladeSliceFactory = Factory.define<AccoladeSliceTypeFragment>(
  ({ associations }) => {
    return {
      __typename: "Case_studyAccoladesAccoladeslicetype",
      type: "AccoladeSliceType",
      primary:
        associations.primary ??
        makeFragmentData(
          accoladeSlicePrimaryFactory.build(),
          AccoladeSliceTypePrimaryFragmentDoc,
        ),
      fields:
        associations.fields ??
        places.map((place) =>
          makeFragmentData(
            accoladeSliceFieldFactory.build({
              accolade_slice_type_award_place: place,
            }),
            AccoladeSliceTypeFieldFragmentDoc,
          ),
        ),
    };
  },
);

export default accoladeSliceFactory;
