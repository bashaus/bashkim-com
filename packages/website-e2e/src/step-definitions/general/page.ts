import { When } from "@cucumber/cucumber";

import { E2EWorld } from "../../world";

When("the user reloads the page", async function (this: E2EWorld) {
  await this.page.reload();
});
