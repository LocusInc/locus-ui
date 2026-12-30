import { expect, test } from "@playwright/test";
import { build } from "esbuild";

let fixture;

test.beforeAll(async () => {
  const result = await build({
    entryPoints: ["tests/visual/controls.fixture.jsx"],
    bundle: true,
    write: false,
    jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"' },
  });
  fixture = result.outputFiles[0].text;
});

async function render(page, width, height, options) {
  await page.setViewportSize({ width, height });
  await page.emulateMedia({ colorScheme: options.appearance });
  await page.setContent('<!doctype html><html lang="en"><body><div id="root"></div></body></html>');
  await page.addStyleTag({ path: "dist/index.css" });
  await page.addStyleTag({ path: "tests/visual/controls.fixture.css" });
  await page.evaluate((config) => {
    window.fixture = config;
  }, options);
  await page.addScriptTag({ content: fixture });
  await expect(page.getByRole("main")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

async function capture(page, name) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, "The fixture must fit the viewport").toBeLessThanOrEqual(0);
  await expect(page).toHaveScreenshot(name + ".png", { fullPage: true });
}

for (const appearance of ["light", "dark"]) {
  for (const kind of ["sizes", "variants"]) {
    const name = kind + "-" + appearance;
    test(name, async ({ page }) => {
      await render(page, 1280, 720, { kind, appearance });
      await capture(page, name);
    });
  }

  for (const width of [320, 768, 1280]) {
    const name = "responsive-" + appearance + "-" + width;
    test(name, async ({ page }) => {
      await render(page, width, 460, { kind: "responsive", appearance });
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: "Focus" })).toBeFocused();
      const hover = page.getByRole("button", { name: "Hover" });
      await hover.hover();
      await expect(hover).toHaveAttribute("data-hovered", "true");
      const loading = page.getByRole("button", { name: "Saving" });
      await expect(loading).toBeDisabled();
      await expect(loading).toHaveAttribute("aria-busy", "true");
      await capture(page, name);
    });
  }

  test("rounded-" + appearance, async ({ page }) => {
    await render(page, 768, 460, { kind: "responsive", appearance, radius: "full" });
    await capture(page, "rounded-" + appearance);
  });
}

// Pair sizes and variants to exercise each without a full Cartesian product.
for (const kind of ["select", "dropdown", "context-menu"]) {
  const cases = [
    ["xs", "outlined", "light"],
    ["sm", "solid", "dark"],
    ["md", kind === "select" ? "clear" : "muted", "light"],
    ["lg", "outlined", "dark"],
    ["xl", "solid", "light"],
    [undefined, undefined, "dark"],
  ];

  for (const [size, variant, appearance] of cases) {
    const name = [kind, variant ?? "unstyled", size, appearance].filter(Boolean).join("-");
    test(name, async ({ page }) => {
      await render(page, 320, 320, { kind, size, appearance, variant });
      if (kind === "context-menu") {
        await page.getByRole("group").click({ button: "right", position: { x: 32, y: 20 } });
      } else {
        const trigger = page.getByRole(kind === "select" ? "combobox" : "button");
        await trigger.press("Enter");
      }

      const menu = page.getByRole(kind === "select" ? "listbox" : "menu");
      await expect(menu).toBeVisible();
      await capture(page, name);
    });
  }
}
