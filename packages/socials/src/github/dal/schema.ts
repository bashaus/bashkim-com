import { z } from "zod";

import { getAppToken, githubAppSchema } from "./app";

export const githubSchema = z
  .object({
    endpoint: z.url().prefault("https://api.github.com/graphql"),
    app: githubAppSchema.partial(),
    token: z.string().nullish(),
  })
  .transform(async ({ app, token, ...github }, ctx) => {
    if (token) {
      return {
        ...github,
        app: undefined,
        token,
      };
    }

    const appToken = await getAppToken(app);
    if (!appToken) {
      ctx.addIssue({
        code: "custom",
        path: ["app"],
        message: "Unable to generate a GitHub token from a private key",
      });

      return z.NEVER;
    }

    return {
      ...github,
      app: undefined,
      token: appToken,
    };
  });
