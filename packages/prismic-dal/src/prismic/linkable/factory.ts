import { faker } from "@faker-js/faker";
import { Factory } from "fishery";

import { PrismicLinkableFragment } from "../../gql/graphql";

export const prismicLinkableFactory = Factory.define<PrismicLinkableFragment>(
  () => {
    return {
      __typename: "_ExternalLink",
      _linkType: "Link.web",
      url: faker.internet.url(),
      target: "_blank",
    };
  },
);
