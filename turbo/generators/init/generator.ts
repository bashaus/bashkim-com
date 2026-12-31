import { PlopTypes } from "@turbo/gen";

import { prismicDalAction } from "./actions/prismic-dal-action";
import { socialsAction } from "./actions/socials-action";
import { websiteAction } from "./actions/website-action";
import { websiteE2EAction } from "./actions/website-e2e-action";
import { websiteI18NAction } from "./actions/website-i18n-action";
import { baseHrefPrompt } from "./prompts/base-href";
import { crowdinTokenPrompt } from "./prompts/crowdin-token";
import { githubPrivateKeyPrompt } from "./prompts/github-private-key";
import { mswEnabledPrompt } from "./prompts/msw-enabled";
import { playwrightHeadlessPrompt } from "./prompts/playwright-headless";
import { prismicioAccessTokenPrompt } from "./prompts/prismicio-access-token";

export default function initGenerator(plop: PlopTypes.NodePlopAPI): void {
  plop.setGenerator("init", {
    description: "Configure environment variables via .env",

    prompts: async () => ({
      ...(await baseHrefPrompt()),
      ...(await crowdinTokenPrompt()),
      ...(await githubPrivateKeyPrompt()),
      ...(await prismicioAccessTokenPrompt()),
      ...(await mswEnabledPrompt()),
      ...(await playwrightHeadlessPrompt()),
    }),

    actions: [
      ...prismicDalAction(),
      ...socialsAction(),
      ...websiteAction(),
      ...websiteE2EAction(),
      ...websiteI18NAction(),
    ],
  });
}
