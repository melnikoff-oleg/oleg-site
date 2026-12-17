import { test, expect } from "@playwright/test";

test("Quala AI-native guide preview, retry and success", async ({page}) => {
  let requests = 0;
  await page.route("**/api/ai-native-engineer", async route => {
    expect(route.request().postDataJSON()).toEqual({email:"reader@example.com",website:"",src:"linkedin"});
    ++requests;
    await route.fulfill({status: requests === 1 ? 502 : 200, json:{ok:requests === 2}});
  });
  await page.goto("/ai-native-engineer?src=linkedin");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.getByRole('heading',{level:1})).toContainText("AI-native engineer");
  await page.getByRole("button",{name:"Next sample page"}).click();
  await expect(page.locator(".book img")).toHaveAttribute("src",/sample-2.webp/);
  await page.locator('.book').click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog img")).toHaveAttribute("src",/sample-3.webp/);
  await page.keyboard.press("Escape");
  const email = page.getByLabel("Email address");
  await email.fill("invalid");
  const submit = page.getByRole("button",{name:"Email me the PDF"});
  await submit.click();
  expect(requests).toBe(0);
  await email.fill("reader@example.com");
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("try again");
  await submit.click();
  await expect(page.locator("#success")).toContainText("reader@example.com");
  await page.getByRole("button",{name:"Use another email"}).click();
  await expect(email).toHaveValue("");
  expect(requests).toBe(2);
});

test("Refuse invalid addresses and cross-site form submissions", async ({request})=>{
  const url = "/api/ai-native-engineer";
  expect((await request.post(url, {data:{email:"bad"}})).status()).toBe(400);
  expect((await request.post(url, {headers:{origin:"https://example.org"},data:{}})).status()).toBe(403);
  expect((await request.post(url, {data:""})).status()).toBe(415);
});
