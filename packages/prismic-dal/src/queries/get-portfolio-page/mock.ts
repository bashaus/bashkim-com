import { HttpResponse } from "msw/http";

import { makeFragmentData } from "../../fragment-data";
import {
  GetPortfolioPageQuery,
  PortfolioPageModelFragmentDoc,
} from "../../gql/graphql";
import { prismicLink } from "../../mock/link";
import { portfolioPageModelFactory } from "../../models/portfolio-page/factory";

export const getPortfolioPageHandler = prismicLink.query<GetPortfolioPageQuery>(
  "GetPortfolioPage",
  () =>
    HttpResponse.json({
      data: {
        portfolioPage: {
          edges: [
            {
              node: makeFragmentData(
                portfolioPageModelFactory.build(),
                PortfolioPageModelFragmentDoc,
              ),
            },
          ],
        },
      },
    }),
);
