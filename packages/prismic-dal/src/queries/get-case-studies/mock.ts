import { HttpResponse } from "msw/http";

import { makeFragmentData } from "../../fragment-data";
import { GetCaseStudiesQuery, MetaModelFragmentDoc } from "../../gql/graphql";
import { prismicLink } from "../../mock/link";
import { prismicMetaFactory } from "../../prismic/meta/factory";

export const getCaseStudiesHandler = prismicLink.query<GetCaseStudiesQuery>(
  "GetCaseStudies",
  () =>
    HttpResponse.json({
      data: {
        caseStudies: {
          edges: [
            {
              node: {
                _meta: makeFragmentData(
                  prismicMetaFactory.build({
                    type: "case_study",
                    uid: "case-study",
                  }),
                  MetaModelFragmentDoc,
                ),
              },
            },
          ],
        },
      },
    }),
);
