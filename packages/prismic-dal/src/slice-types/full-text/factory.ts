import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  FullTextSliceTypeFragment,
  FullTextSliceTypePrimaryFragment,
  FullTextSliceTypePrimaryFragmentDoc,
} from "../../gql/graphql";
import { prismicHeading3Factory } from "../../prismic/heading/factory";
import { prismicParagraphFactory } from "../../prismic/paragraph/factory";

export const fullTextSlicePrimaryFactory =
  Factory.define<FullTextSliceTypePrimaryFragment>(() => {
    return {
      __typename: "Case_studyBodyFulltextslicetypePrimary",
      full_text_slice_type_body: [
        prismicHeading3Factory.build(),
        ...prismicParagraphFactory.buildList(5),
      ],
    };
  });

export const fullTextSliceFactory = Factory.define<FullTextSliceTypeFragment>(
  ({ associations }) => {
    return {
      __typename: "Case_studyBodyFulltextslicetype",
      type: "FullTextSliceType",
      primary:
        associations.primary ??
        makeFragmentData(
          fullTextSlicePrimaryFactory.build(),
          FullTextSliceTypePrimaryFragmentDoc,
        ),
    };
  },
);
