import { faker } from "@faker-js/faker";
import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  CaseStudyInfoDeliverableModelFragment,
  PrismicLinkableFragmentDoc,
} from "../../gql/graphql";
import { prismicLinkableFactory } from "../../prismic/linkable/factory";

export const caseStudyInfoDeliverableModelFactory =
  Factory.define<CaseStudyInfoDeliverableModelFragment>(() => {
    return {
      __typename: "Case_studyInfo_deliverables",
      info_deliverable_name: faker.lorem.words(2),
      info_deliverable_link: makeFragmentData(
        prismicLinkableFactory.build(),
        PrismicLinkableFragmentDoc,
      ),
    };
  });
