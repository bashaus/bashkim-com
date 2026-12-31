import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import { E2EWorld } from "../../world";

Then(
  "the user should {visibility} the text {string}",
  async function (this: E2EWorld, ensureVisible: boolean, text: string) {
    const element = this.page.getByText(text, { exact: true });

    if (ensureVisible) {
      await expect(element).toBeVisible();
    } else {
      await expect(element).not.toBeAttached();
    }
  },
);

When("the user closes the cookies notice", async function (this: E2EWorld) {
  await this.page.getByRole("button", { name: "Close" }).click();
});

When("the user reloads the page", async function (this: E2EWorld) {
  await this.page.reload();
});
