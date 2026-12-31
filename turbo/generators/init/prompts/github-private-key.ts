import { resolve } from "node:path";

import { input } from "@inquirer/prompts";
import { z } from "zod";

import { zodValidator } from "../../helpers/zod";

const githubPrivateKeySchema = z.string().trim().min(1);

export async function githubPrivateKeyPrompt() {
  const value = await input({
    message: "Where is the GitHub App private key PEM file?",
    validate: zodValidator(githubPrivateKeySchema),
  });

  return { githubAppPrivateKeyFile: resolve(value) };
}
