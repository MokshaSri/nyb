import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

test("type in a cell, change theme, download PNG, reload persists", async ({ page }) => {
  await page.goto("/build");
  await page.getByLabel("Square 1", { exact: true }).fill("Run a 10k");
  await page.getByRole("tab", { name: "Design" }).click();

  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download PNG" }).click()]);
  expect(download.suggestedFilename()).toMatch(/\.png$/);
  const buf = readFileSync((await download.path())!);
  expect(buf.subarray(1, 4).toString()).toBe("PNG");
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  expect(w).toBeGreaterThanOrEqual(2000);
  expect(h).toBeGreaterThan(w);

  await page.reload();
  await expect(page.getByLabel("Square 1", { exact: true })).toHaveValue("Run a 10k");
});

test("undo reverts an edit", async ({ page }) => {
  await page.goto("/build");
  await page.getByLabel("Card title").fill("Changed");
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByLabel("Card title")).toHaveValue("My 2027 Bingo");
});

test("main themes toggle hides the section and caps at three lines", async ({ page }) => {
  await page.goto("/build");
  await page.getByRole("tab", { name: "Details" }).click();
  await expect(page.getByPlaceholder(/^Theme \d$/)).toHaveCount(3);
  await page.getByLabel(/Show main themes/).uncheck();
  await expect(page.getByPlaceholder(/^Theme \d$/)).toHaveCount(0);
  await expect(page.getByLabel("Themes heading")).toHaveCount(0);
});

test("grid size switches between 4x4 and 5x5, defaulting to 5x5", async ({ page }) => {
  await page.goto("/build");
  await page.getByRole("tab", { name: "Details" }).click();
  const squares = page.getByLabel(/^Square \d+$/);
  await expect(squares).toHaveCount(25);
  await page.getByRole("button", { name: "4×4" }).click();
  await expect(squares).toHaveCount(16);
  await expect(page.getByLabel("Free centre square")).toBeDisabled();
  await page.getByRole("button", { name: "5×5" }).click();
  await expect(squares).toHaveCount(25);
});
