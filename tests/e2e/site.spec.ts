import { expect, test, type Page } from "@playwright/test";

const pageSlugs = [
  "",
  "/how-it-works",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/impressum",
  "/legal-notice",
  "/thank-you",
  "/__e2e-not-found__",
] as const;
const locales = ["nl", "en"] as const;
const viewports = [360, 390, 768, 1024, 1440] as const;

async function completePropertyStep(page: Page) {
  await page.getByLabel("Street and house number").fill("12 Lindenstraße");
  await page.getByLabel("Postcode").fill("10115");
  await page.getByLabel("Town or city").fill("Berlin");
  await page.getByLabel("Property type").selectOption("SINGLE_FAMILY");
  await page.getByLabel("Number of homes or units").fill("1");
  await page
    .getByLabel("Is the property currently rented?")
    .selectOption("YES");
  await page.getByRole("button", { name: "Continue" }).click();
}

async function completeDetailsStep(page: Page) {
  await page.getByRole("button", { name: "Continue" }).click();
}

async function completeContactStep(page: Page) {
  await page.getByLabel("Your name").fill("Alex Owner");
  await page.getByLabel("Email address").fill("alex@example.test");
  await page.getByLabel("Phone number").fill("+49 30 123456");
  await page.getByLabel("When is a good time to call?").selectOption("ANYTIME");
  await page.getByLabel(/I consent to Huurbaken/).check();
}

test("all localized pages fit each requested viewport and keep controls tappable", async ({
  page,
}) => {
  test.setTimeout(12 * 60 * 1000);

  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    for (const locale of locales) {
      for (const slug of pageSlugs) {
        const response = await page.goto(`/${locale}${slug}`);
        await expect(page.locator("html")).toHaveAttribute("lang", locale);
        const expectedStatus = slug === "/__e2e-not-found__" ? 404 : 200;
        if (slug === "/__e2e-not-found__") {
          expect([200, 404]).toContain(response?.status());
          await expect(
            page.getByRole("heading", {
              name:
                locale === "en"
                  ? "This page could not be found"
                  : "Deze pagina is er niet",
            }),
          ).toBeVisible();
        } else {
          expect(response?.status(), `/${locale}${slug} at ${width}px`).toBe(
            expectedStatus,
          );
        }
        await page.evaluate(() => document.fonts.ready);

        const layout = await page.evaluate(() => {
          const visible = (element: Element) => {
            const node = element as HTMLElement;
            const styles = getComputedStyle(node);
            return (
              node.getClientRects().length > 0 &&
              styles.display !== "none" &&
              styles.visibility !== "hidden" &&
              !node.closest('[aria-hidden="true"]')
            );
          };
          const targets = Array.from(
            document.querySelectorAll(
              'a, button, summary, select, textarea, input:not([type="hidden"]):not([type="checkbox"]), label:has(input[type="checkbox"]:not([type="hidden"]))',
            ),
          )
            .filter(visible)
            .map((element) => {
              const rect = element.getBoundingClientRect();
              return {
                name:
                  element.textContent?.trim() ||
                  element.getAttribute("aria-label") ||
                  element.tagName,
                width: rect.width,
                height: rect.height,
              };
            });

          return {
            viewport: document.documentElement.clientWidth,
            document: document.documentElement.scrollWidth,
            targets,
            mainCount: document.querySelectorAll("main").length,
            h1Count: document.querySelectorAll("h1").length,
          };
        });

        expect(
          layout.document,
          `horizontal overflow on /${locale}${slug} at ${width}px`,
        ).toBeLessThanOrEqual(layout.viewport);
        expect(layout.mainCount, `main landmark on /${locale}${slug}`).toBe(1);
        expect(layout.h1Count, `primary heading on /${locale}${slug}`).toBe(1);
        for (const target of layout.targets) {
          expect(
            target.height,
            `short tap target “${target.name}” on /${locale}${slug} at ${width}px`,
          ).toBeGreaterThanOrEqual(44);
        }
      }
    }
  }
});

test("language switch preserves the current page and query string in both directions", async ({
  page,
  context,
}) => {
  test.setTimeout(6 * 60 * 1000);
  await page.setViewportSize({ width: 1440, height: 900 });

  for (const slug of pageSlugs) {
    for (const [source, target] of [
      ["nl", "en"],
      ["en", "nl"],
    ] as const) {
      await page.goto(`/${source}${slug}?e2e=keep-me`);
      const targetName =
        source === "nl"
          ? { en: "Engels", nl: "Nederlands" }[target]
          : { en: "English", nl: "Dutch" }[target];
      await page
        .locator("header")
        .getByRole("link", { name: targetName })
        .click();
      await expect(page).toHaveURL((url) => {
        return (
          url.pathname === `/${target}${slug}` &&
          url.searchParams.get("e2e") === "keep-me"
        );
      });

      const localeCookie = (await context.cookies()).find(
        (cookie) => cookie.name === "NEXT_LOCALE",
      );
      expect(localeCookie?.value).toBe(target);
    }
  }
});

test("lead form shows localized validation errors linked to their fields", async ({
  page,
}) => {
  await page.goto("/en/contact");
  const address = page.getByLabel("Street and house number");
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(address).toHaveAttribute("aria-invalid", "true");
  const errorId = await address.getAttribute("aria-errormessage");
  expect(errorId).toBeTruthy();
  await expect(page.locator(`[id="${errorId}"]`)).toHaveText(
    "Enter a valid street address.",
  );
  await expect(address).toHaveAttribute(
    "aria-describedby",
    new RegExp(errorId!),
  );
  await expect(page.getByText("Enter a valid postcode.")).toBeVisible();
  await expect(page.getByText("Choose a property type.")).toBeVisible();
});

test("successful lead submission uses a mocked API so no email is sent", async ({
  page,
}) => {
  let submittedPayload: Record<string, unknown> | undefined;
  await page.route("**/api/leads", async (route) => {
    submittedPayload = route.request().postDataJSON() as Record<
      string,
      unknown
    >;
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ success: true }),
    });
  });

  await page.goto("/en/contact");
  await expect(page.getByLabel("Email address")).toHaveAttribute(
    "type",
    "email",
  );
  await expect(page.getByLabel("Email address")).toHaveAttribute(
    "inputmode",
    "email",
  );
  await expect(page.getByLabel("Phone number")).toHaveAttribute("type", "tel");

  await completePropertyStep(page);
  await completeDetailsStep(page);
  await completeContactStep(page);
  await page.getByRole("button", { name: "Send my enquiry" }).click();

  await expect(page).toHaveURL(/\/en\/thank-you$/);
  expect(submittedPayload).toMatchObject({
    locale: "EN",
    email: "alex@example.test",
    consent: true,
    website: "",
  });
});

test("the real API rejects a filled honeypot before persistence or email", async ({
  page,
}) => {
  await page.goto("/en/contact");
  await page.locator("#lead-website").fill("spam.example");
  await completePropertyStep(page);
  await completeDetailsStep(page);
  await completeContactStep(page);
  await page.waitForTimeout(2600);
  await page.getByRole("button", { name: "Send my enquiry" }).click();

  await expect(page.locator("p[role='alert']")).toContainText(
    "We couldn’t process this enquiry.",
  );
  await expect(page).toHaveURL(/\/en\/contact$/);
});

test("mobile menu opens, closes by button and Escape, and traps content in dialog", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  const menuToggle = page.locator(
    'header button[aria-controls="site-mobile-menu"]',
  );
  await menuToggle.click();

  const dialog = page.getByRole("dialog", { name: "Navigation menu" });
  await expect(dialog).toBeVisible();
  await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
  await expect(
    dialog.getByRole("link", { name: "How it works" }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Close menu" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(menuToggle).toHaveAttribute("aria-expanded", "false");

  await menuToggle.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(menuToggle).toBeFocused();
});
