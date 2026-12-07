import { graphql } from "../../gql";

export const CaseStudyBodyModel = graphql(`
  fragment CaseStudyBodyModel on Case_study {
    __typename
    body {
      ...SliceModel
    }
  }
`);
