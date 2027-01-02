import { expect, test } from "@playwright/test";

const pages = [
  { locale: "fr", text: "Ce site est en construction." },
  { locale: "en", text: "This site is being built." },
];

for (const { locale, text } of pages) {
  test(`shows the home page in "${locale}"`, async ({ page }) => {
    await page.goto(`/${locale}`);

    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.getByText(text)).toBeVisible();
  });
}

test("answers 404 for a language that does not exist", async ({ request }) => {
  const response = await request.get("/de");
  expect(response.status()).toBe(404);
});

test.describe("with a browser set to English", () => {
  test.use({ locale: "en-GB" });

  test("sends the visitor from / to /en", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });
});
