import { createRequire } from "node:module";
import { dirname, join } from "node:path";

import type { StorybookConfig } from "@storybook/nextjs-vite";
import svgr from "vite-plugin-svgr";

const require = createRequire(import.meta.url);

function getAbsolutePath(value: string): string {
  return dirname(require.resolve(join(value, "package.json")));
}

const config: StorybookConfig = {
  core: {
    disableTelemetry: true,
  },

  framework: {
    name: getAbsolutePath("@storybook/nextjs-vite"),
    options: {
      image: {
        excludeFiles: ["**/*.svg"],
      },
    },
  },

  stories: ["../src/**/stories.@(ts|tsx)"],
  storySorts: [{ order: ["Home", "*"] }],

  async viteFinal(config) {
    const { mergeConfig } = await import("vite");
    return mergeConfig(config, {
      plugins: [
        svgr({
          include: "**/*.svg",
        }),
      ],
    });
  },
};

export default config;
