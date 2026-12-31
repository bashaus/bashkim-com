import { Then, When } from "@cucumber/cucumber";
import { expect, type Page } from "@playwright/test";

import { E2EWorld } from "../../world";

function getToastByHeading(page: Page, heading: string) {
  return page.getByRole("alert").filter({
    has: page.getByRole("heading", { name: heading, exact: true }),
  });
}

Then(
  "the user should {visibility} a toast with the heading {text}",
  async function (this: E2EWorld, ensureVisible: boolean, heading: string) {
    const toast = getToastByHeading(this.page, heading);

    if (ensureVisible) {
      await expect(toast).toHaveCount(1);
      await expect(toast).toBeVisible();
    } else {
      await expect(toast).toHaveCount(0);
    }
  },
);

When(
  "the user closes the toast with the heading {text}",
  async function (this: E2EWorld, heading: string) {
    const toast = getToastByHeading(this.page, heading);
    await expect(toast).toHaveCount(1);
    await toast.getByRole("button", { name: /^Close/ }).click();
  },
);
