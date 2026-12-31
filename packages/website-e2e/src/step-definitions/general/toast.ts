import { When } from "@cucumber/cucumber";

import { E2EWorld } from "../../world";

When("the user closes the toast", async function (this: E2EWorld) {
  const toast = this.page.getByRole("alert").last();
  await toast.getByRole("button", { name: /^Close/ }).click();
});
