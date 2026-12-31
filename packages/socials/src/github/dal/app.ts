import { createAppAuth } from "@octokit/auth-app";
import { z } from "zod";

import { privateKeySchema } from "./private-key";

export const githubAppSchema = z.object({
  appId: z.string().min(1).prefault("6376135"),
  clientId: z.string().min(1).prefault("Iv23li160SI3nPhSjy6p"),
  installationId: z.string().min(1).prefault("198689936"),
  privateKey: privateKeySchema,
});

export async function getAppToken(params: unknown) {
  const vars = await githubAppSchema.parseAsync(params);

  const auth = createAppAuth({
    appId: vars.appId,
    clientId: vars.clientId,
    privateKey: vars.privateKey,
  });

  const { token } = await auth({
    type: "installation",
    installationId: vars.installationId,
  });

  return token;
}
