import { Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

import { E2EWorld } from "../../world";

Then(
  "the user should {visibility} the heading {string}",
  async function (this: E2EWorld, ensureVisible: boolean, text: string) {
    const heading = this.page.getByRole("heading", { name: text });

    if (ensureVisible) {
      await expect(heading).toBeVisible();
    } else {
      await expect(heading).not.toBeAttached();
    }
  },
);

Then(
  "the user should {visibility} the text {text} exactly {number} times",
  async function (
    this: E2EWorld,
    ensureVisible: boolean,
    text: string,
    count: number,
  ) {
    const element = this.page.getByText(text, { exact: true });
    await expect(element).toHaveCount(count);

    if (ensureVisible) {
      for (let index = 0; index < count; index += 1) {
        await expect(element.nth(index)).toBeVisible();
      }
    } else {
      await expect(element).not.toBeAttached();
    }
  },
);
