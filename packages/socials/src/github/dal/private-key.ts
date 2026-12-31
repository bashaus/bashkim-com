import { readFile } from "node:fs/promises";

import { z } from "zod";

export const privateKeySchema = z
  .string()
  .min(1)
  .transform(async (val, ctx) => {
    if (!val.startsWith("@")) {
      return val.replace(/\\n/g, "\n");
    }

    const filePath = val.slice(1);
    if (!filePath) {
      ctx.addIssue({
        code: "custom",
        message: "File path cannot be empty after '@'",
      });

      return z.NEVER;
    }

    try {
      return await readFile(filePath, "utf8");
    } catch (err) {
      ctx.addIssue({
        code: "custom",
        message: `Failed to read private key file at "${filePath}": ${
          err instanceof Error ? err.message : String(err)
        }`,
      });

      return z.NEVER;
    }
  })
  .pipe(
    z.string().trim().startsWith("-----BEGIN", {
      message: "Private key must be a valid PEM-formatted key",
    }),
  );
