import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import { E2EWorld } from "../../world";

Then("the cookies notice should appear once", async function (this: E2EWorld) {
  await expect(
    this.page.getByText("This website uses cookies", { exact: true }),
  ).toHaveCount(1);
});

When("the user closes the cookies notice", async function (this: E2EWorld) {
  await this.page.getByRole("button", { name: "Close" }).click();
});
