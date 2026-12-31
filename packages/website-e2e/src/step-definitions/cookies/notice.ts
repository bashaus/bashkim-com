import { When } from "@cucumber/cucumber";

import { E2EWorld } from "../../world";

When("the user closes the cookies notice", async function (this: E2EWorld) {
  await this.page.getByRole("button", { name: "Close" }).click();
});
