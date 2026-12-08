import { HttpResponse } from "msw/http";

import { makeFragmentData } from "../../fragment-data";
import { GetHomePageQuery, HomePageModelFragmentDoc } from "../../gql/graphql";
import { prismicLink } from "../../mock/link";
import { homePageModelFactory } from "../../models/home-page/factory";

export const getHomePageHandler = prismicLink.query<GetHomePageQuery>(
  "GetHomePage",
  () =>
    HttpResponse.json({
      data: {
        homePage: {
          edges: [
            {
              node: makeFragmentData(
                homePageModelFactory.build(),
                HomePageModelFragmentDoc,
              ),
            },
          ],
        },
      },
    }),
);
