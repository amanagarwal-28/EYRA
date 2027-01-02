import { test, expect } from "@playwright/test";
import { LAUNCH_DATE_ISO } from "../../lib/launch-mode";

// The launch date: 25 January 2027 at midnight in India, shown on the
// Launching Soon page, its metadata and its countdown.

test("the launch date is 25 January 2027, 00:00 IST", () => {
  expect(new Date(LAUNCH_DATE_ISO).toISOString()).toBe("2027-01-24T18:30:00.000Z");
});

test("the Launching Soon page shows the launch date in its text and metadata", async ({ page }) => {
  await page.goto("/launching-soon");
  await expect(page).toHaveTitle("EYRA | Launching 25/01/2027");
  await expect(page.getByText("25 / 01 / 2027")).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /launches on 25 January 2027/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "EYRA | Launching 25/01/2027");
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", "EYRA | Launching 25/01/2027");
});

test("the countdown runs to the launch date", async ({ page }) => {
  // One day, two hours and three minutes before launch, in IST.
  await page.clock.setFixedTime(new Date("2027-01-23T21:57:00+05:30"));
  await page.goto("/launching-soon");
  const timer = page.getByRole("timer", { name: "Time remaining until launch" });
  await expect(timer).toContainText("01Days");
  await expect(timer).toContainText("02Hours");
  await expect(timer).toContainText("03Minutes");
});
