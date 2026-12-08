import { password } from "@inquirer/prompts";
import { z } from "zod";

import { zodValidator } from "../../helpers/zod";

const crowdinTokenSchema = z.string().length(80);

export async function crowdinTokenPrompt() {
  const value = await password({
    message: "What is the crowdin token?",
    validate: zodValidator(crowdinTokenSchema),
  });

  return { crowdinApiToken: value };
}
