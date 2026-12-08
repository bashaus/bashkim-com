import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";
import { introspectionResult } from "@bashkim-com/prismic-dal";
import * as prismic from "@prismicio/client";
import { enableAutoPreviews } from "@prismicio/next";
import { z } from "zod";

import { prismicRoutes } from "./routes";

const prismicClientConfigSchema = z.object({
  accessToken: z.string(),
  repositoryName: z.string().default("bashkim-com"),
});

const { accessToken, repositoryName } = prismicClientConfigSchema.parse({
  accessToken: process.env["PRISMICIO_ACCESS_TOKEN"],
});

const uri = prismic.getGraphQLEndpoint(repositoryName);
export const prismicClient = prismic.createClient(repositoryName, {
  accessToken,
  routes: prismicRoutes,
});

enableAutoPreviews({ client: prismicClient });

export const apolloClient = new ApolloClient({
  cache: new InMemoryCache({
    possibleTypes: introspectionResult.possibleTypes,
  }),
  link: ApolloLink.from([
    new HttpLink({
      uri,
      useGETForQueries: true,
      fetch: (input: RequestInfo | URL, init?: RequestInit) =>
        prismicClient.graphQLFetch(input as RequestInfo, init),
      fetchOptions: {
        next: {
          tags: ["prismic"],
        },
      },
    }),
  ]),
});
