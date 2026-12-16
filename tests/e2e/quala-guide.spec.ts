import { test, expect } from "@playwright/test";

test("Quala guide preview, retry and download", async ({ page }) => {
  let attempts = 0;
  await page.route("**/api/ai-interview-playbook/lead", async route => {
    expect(route.request().postDataJSON()).toEqual({
      step: "email", email: "reader@example.com", src: "ai-code-review-linkedin",
    });
    attempts++;
    await route.fulfill(attempts === 1 ? { status: 500, json: {error: "Retry"} } : { json: {ok: true} });
  });
  await page.goto("/ai-code-review?src=linkedin");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", {name: "Enlarge the first page"}).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByLabel("Work email").fill("reader@example.com");
  const submit = page.getByRole("button", {name: /Get the free PDF/});
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("try again");
  const download = page.waitForEvent("download");
  await submit.click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("Quala-AI-Code-Review.pdf");
  expect(await file.failure()).toBeNull();
  await expect(page.getByText("Open in browser")).toBeVisible();
  expect(attempts).toBe(2);
});
