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

Then(
  "the text {string} should appear {number} times",
  async function (this: E2EWorld, text: string, count: number) {
    await expect(this.page.getByText(text, { exact: true })).toHaveCount(count);
  },
);
