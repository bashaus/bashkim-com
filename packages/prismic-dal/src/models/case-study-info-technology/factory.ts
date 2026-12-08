import { Factory } from "fishery";

import { makeFragmentData } from "../../fragment-data";
import {
  CaseStudyInfoTechnologyModelFragment,
  TechnologyModelFragmentDoc,
} from "../../gql/graphql";
import { technologyModelFactory } from "../technology/factory";

export const caseStudyInfoTechnologyModelFactory =
  Factory.define<CaseStudyInfoTechnologyModelFragment>(({ associations }) => {
    return {
      __typename: "Case_studyInfo_technologies",
      info_technology: associations.info_technology
        ? associations.info_technology
        : makeFragmentData(
            technologyModelFactory.build(),
            TechnologyModelFragmentDoc,
          ),
    };
  });
