import { z } from "zod";

import { githubSchema } from "./github/dal/schema";

export const envSchema = z.object({
  github: githubSchema,
});

const env = await envSchema.parseAsync({
  github: {
    endpoint: process.env["GITHUB_ENDPOINT"],
    token: process.env["GITHUB_TOKEN"],
    app: {
      appId: process.env["GITHUB_APP_ID"],
      clientId: process.env["GITHUB_CLIENT_ID"],
      installationId: process.env["GITHUB_INSTALLATION_ID"],
      privateKey: process.env["GITHUB_PRIVATE_KEY"],
    },
  },
});

export default env;
