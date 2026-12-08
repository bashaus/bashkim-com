import { HttpResponse } from "msw/http";

import { makeFragmentData } from "../../fragment-data";
import {
  CaseStudyBodyModelFragmentDoc,
  GetCaseStudyBodyQuery,
} from "../../gql/graphql";
import { prismicLink } from "../../mock/link";
import { caseStudyBodyModelFactory } from "../../models/case-study-body/factory";

export const getCaseStudyBodyHandler = prismicLink.query<GetCaseStudyBodyQuery>(
  "GetCaseStudyBody",
  () =>
    HttpResponse.json({
      data: {
        caseStudyBody: {
          edges: [
            {
              node: makeFragmentData(
                caseStudyBodyModelFactory.build(),
                CaseStudyBodyModelFragmentDoc,
              ),
            },
          ],
        },
      },
    }),
);
