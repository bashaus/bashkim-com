import { graphql } from "../../gql";
import { CaseStudyPageModelFragment } from "../../gql/graphql";
import { isObject } from "../../helpers/is-object";

export const CaseStudyDetailsModel = graphql(`
  fragment CaseStudyDetailsModel on Case_study {
    __typename
    _meta {
      id
      uid
    }

    meta_title
    meta_description
    image_icon
  }
`);

export function isCaseStudy(p: unknown): p is CaseStudyPageModelFragment {
  return isObject(p) && p["__typename"] === "Case_study";
}
