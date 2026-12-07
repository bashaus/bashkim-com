import { faker } from "@faker-js/faker";
import { DeepPartial, Factory } from "fishery";
import { Required } from "utility-types";

import { MetaModelFragment } from "../../gql/graphql";
import { prismicDateTimeFactory } from "../date-time/factory";

export const prismicMetaFactory = Factory.define<
  MetaModelFragment,
  never,
  MetaModelFragment,
  Required<DeepPartial<MetaModelFragment>, "type">
>(() => {
  return {
    __typename: "Meta",
    id: faker.string.alphanumeric(16),
    lang: "en",
    alternateLanguages: [],
    uid: faker.lorem.slug(),
    tags: [],
    type: "unknown",
    firstPublicationDate: prismicDateTimeFactory.build(),
    lastPublicationDate: prismicDateTimeFactory.build(),
  };
});
