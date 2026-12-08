import { faker } from "@faker-js/faker";
import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  MetaModelFragmentDoc,
  TechnologyModelFragment,
} from "../../gql/graphql";
import { prismicImageIconFactory } from "../../prismic/image/factory";
import { prismicMetaFactory } from "../../prismic/meta/factory";

export const technologyModelFactory = Factory.define<TechnologyModelFragment>(
  ({ associations, sequence }) => {
    return {
      __typename: "Technology",
      _meta: makeFragmentData(
        prismicMetaFactory.build({
          type: "technology",
          uid: `technology-${sequence}`,
        }),
        MetaModelFragmentDoc,
      ),
      technology_name: faker.lorem.words(2),
      technology_icon:
        associations.technology_icon ?? prismicImageIconFactory.build(),
    };
  },
);
