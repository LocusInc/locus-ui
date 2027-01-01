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
  test("aspect-ratio-" + appearance, async ({ page }) => {
    await render(page, 320, 650, { kind: "aspect-ratio", appearance });
    await capture(page, "aspect-ratio-" + appearance);
  });

  test("accordion-slots-" + appearance, async ({ page }) => {
    await render(page, 320, 300, { kind: "accordion-slots", appearance, variant: "muted" });
    await capture(page, "accordion-slots-" + appearance);
  });

  test("spinner-" + appearance, async ({ page }) => {
    await render(page, 320, 200, { kind: "spinner", appearance });
    await capture(page, "spinner-" + appearance);
  });

  test("kbd-" + appearance, async ({ page }) => {
    await render(page, 320, 280, { kind: "kbd", appearance });
    await capture(page, "kbd-" + appearance);
  });

  test("button-icons-" + appearance, async ({ page }) => {
    await render(page, 400, 300, { kind: "button-icons", appearance });
    const icons = page.getByRole("region", { name: "Sizes" }).locator("svg");
    const sizes = await icons.evaluateAll((elements) => elements.map((element) => {
      const { width, height } = element.getBoundingClientRect();

      return [width, height];
    }));

    expect(sizes).toEqual([[14, 14], [16, 16], [18, 18], [20, 20], [24, 24]]);
    await capture(page, "button-icons-" + appearance);
  });

  test("icon-button-" + appearance, async ({ page }) => {
    await render(page, 320, 320, { kind: "icon-button", appearance });
    await page.keyboard.press("Tab");
    const sizes = page.getByRole("button", { name: "Next", exact: true });

    await expect(sizes.first()).toBeFocused();
    const dimensions = await sizes.evaluateAll((buttons) => buttons.map((button) => {
      const box = button.getBoundingClientRect();
      const icon = button.querySelector("svg").getBoundingClientRect();

      return [
        box.width, box.height, icon.width, icon.height,
        icon.left - box.left - (box.width - icon.width) / 2,
        icon.top - box.top - (box.height - icon.height) / 2,
      ];
    }));

    expect(dimensions).toEqual([
      [24, 24, 14, 14, 0, 0],
      [32, 32, 16, 16, 0, 0],
      [40, 40, 18, 18, 0, 0],
      [48, 48, 20, 20, 0, 0],
      [56, 56, 24, 24, 0, 0],
    ]);
    await capture(page, "icon-button-" + appearance);
  });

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

test("aspect ratio sizes media and layout content at each breakpoint", async ({ page }) => {
  await render(page, 320, 700, { kind: "aspect-ratio", appearance: "light" });
  const frame = page.locator(".lcs-aspect-ratio").first();
  const images = page.getByRole("img", { name: "Sun" });

  await expect(images).toHaveCount(5);

  for (const [index, mode] of ["cover", "contain", "fill", "none", "scale-down"].entries()) {
    const image = images.nth(index);

    await expect(image).toHaveCSS("object-fit", mode);
    await expect(image).toHaveCSS("width", "100px");
    await expect(image).toHaveCSS("height", "100px");
  }

  await expect(page.locator("video")).toHaveCSS("height", "50px");
  await expect(page.locator("video")).toHaveCSS("object-position", "0% 0%");
  await expect(page.locator("[ratio], [fit], [position]")).toHaveCount(0);

  for (const [width, ratio] of [[320, 1], [520, 4 / 3], [768, 1.5], [1024, 16 / 9], [1280, 2], [1640, 3]]) {
    await page.setViewportSize({ width, height: 800 });
    const bounds = await frame.boundingBox();

    expect(bounds.height).toBeCloseTo(bounds.width / ratio, 1);
    expect(await frame.locator(":scope > .flex").boundingBox()).toEqual(bounds);
  }
});

test("progress bars exclude decorative fills from completion but include them in layout", async ({ page }) => {
  await render(page, 320, 260, { kind: "progress", appearance: "light" });
  const bar = (name) => page.getByRole("progressbar", { name, exact: true });

  await expect(page.getByRole("progressbar")).toHaveCount(8);
  await expect(page.locator(".progress-bar-fill:not([aria-hidden=true])")).toHaveCount(0);

  for (const [name, percent, widths] of [
    ["Download", 30, [30, 20]],
    ["Combined", 50, [30, 20]],
    ["Queued", 0, [30, 20]],
    ["Scaled", 80, [50, 50]],
    ["Full", 100, [50, 50]],
    ["Single", 70, [70]],
    ["Empty", 0, [0]],
  ]) {
    const root = bar(name);

    await expect(root).toHaveAttribute("aria-valuenow", String(percent));
    await expect(root).toHaveAttribute("aria-valuetext", `${percent / 10} of 10 files`);
    const rendered = await root.evaluate((track) => {
      const width = track.getBoundingClientRect().width;

      return Array.from(track.children, (fill) =>
        Math.round(100 * fill.getBoundingClientRect().width / width),
      );
    });

    expect(rendered).toEqual(widths);
  }

  await expect(bar("Unknown")).toHaveAttribute("data-indeterminate", "true");
  await expect(bar("Unknown")).not.toHaveAttribute("aria-valuenow");
  await expect(bar("Unknown")).not.toHaveAttribute("aria-valuetext");
  await expect(bar("Unknown").locator(".progress-bar-fill")).toHaveCount(1);
});

test("accordion end slots precede the clickable chevron in both directions", async ({ page }) => {
  await render(page, 520, 320, { kind: "accordion-slots", appearance: "light", variant: "muted" });
  const toggle = page.getByRole("button", { name: "Season 1" });
  const indicator = toggle.locator(".accordion-header-indicator");
  const slot = page.locator(".accordion-header-end").first();

  for (const direction of ["ltr", "rtl"]) {
    await page.locator("main").evaluate((node, dir) => {
      node.dir = dir;
    }, direction);
    const icon = await indicator.boundingBox();
    const end = await slot.boundingBox();

    if (direction === "ltr") {
      expect(end.x + end.width).toBeLessThanOrEqual(icon.x);
    } else {
      expect(icon.x + icon.width).toBeLessThanOrEqual(end.x);
    }

    await indicator.click();
    await expect(toggle).toHaveAttribute("aria-expanded", direction === "ltr" ? "false" : "true");
  }
});

test("accordion slots are independent of toggles and keyboard navigation", async ({ page }) => {
  await render(page, 520, 320, { kind: "accordion-slots", appearance: "light", variant: "outlined" });
  const first = page.getByRole("button", { name: "Season 1" });
  const second = page.getByRole("button", { name: "Season 2 with bonus episodes" });
  const last = page.getByRole("button", { name: "Season 4" });
  const select = page.getByRole("checkbox", { name: "Select season 1" });
  const retry = page.getByRole("button", { name: /Retry/ });

  await expect(page.getByRole("heading", { name: "Season 1", exact: true })).toHaveCount(1);
  await expect(page.locator("h3 .accordion-header-start, h3 .accordion-header-end")).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(select).toBeFocused();
  await page.keyboard.press("Space");
  await expect(select).toBeChecked();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(second).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(retry).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(retry).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(retry).toHaveText("Retry 1");
  await expect(second).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Shift+Tab");
  await expect(second).toBeFocused();
  await page.keyboard.press("Space");
  await retry.click();
  await expect(retry).toHaveText("Retry 2");
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  const third = page.getByRole("checkbox", { name: "Select season 3" });

  await expect(third).toBeFocused();
  await third.click();
  await expect(third).toBeChecked();
  await expect(page.getByRole("button", { name: "Season 3" })).toBeDisabled();
  await second.press("ArrowDown");
  await expect(last).toBeFocused();
  await last.press("Home");
  await expect(first).toBeFocused();
  await first.press("End");
  await expect(last).toBeFocused();
});

test("spinner sizing, status, keyboard focus and motion preferences", async ({ page }) => {
  await render(page, 320, 200, { kind: "spinner", appearance: "light" });
  await expect(page.getByRole("status")).toHaveText("Loading documents");
  await expect(page.locator(".spinner:not([aria-hidden])")).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Saving" })).toBeDisabled();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused();

  const sizes = await page.locator(".spinner[data-size] svg").evaluateAll((icons) =>
    icons.map((icon) => icon.getBoundingClientRect().width),
  );

  expect(sizes).toEqual([14, 16, 18, 20, 24, 48, 14, 16, 18, 20, 24, 48]);

  for (const variant of ["lines", "ring"]) {
    await expect(page.locator(`.spinner[data-variant="${variant}"] svg`).first()).toHaveCSS("animation-name", "none");
  }

  await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "active" });
  await expect(page.locator(".spinner:not([data-variant]) svg")).toHaveCSS("animation-name", "none");

  for (const variant of ["lines", "ring"]) {
    const icon = page.locator(`.spinner[data-variant="${variant}"] svg`).first();

    await expect(icon).toHaveCSS("animation-name", "lcs-spinner-rotate");
    await expect(icon).toBeVisible();
  }
});

test("kbd preserves keyboard text and stays out of the tab order", async ({ page }) => {
  await render(page, 320, 280, { kind: "kbd", appearance: "light" });
  const native = page.locator("kbd:not([data-variant])");

  await expect(native).toHaveCSS("display", "inline");
  await expect(native).toHaveCSS("padding", "0px");
  await expect(native).toHaveCSS("border-width", "0px");
  await expect(page.getByText("Shift + Tab")).toHaveCSS("white-space", "nowrap");
  await expect(page.locator(".input-slot kbd")).toMatchAriaSnapshot(`- text: Command K`);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("textbox", { name: "Search" })).toBeFocused();

  await page.emulateMedia({ forcedColors: "active" });

  for (const variant of ["solid", "outlined", "muted"]) {
    const key = page.locator(`kbd[data-variant="${variant}"]`).first();

    await expect(key).toHaveCSS("border-width", "1px");
    await expect(key).toHaveCSS("forced-color-adjust", "auto");
  }
});

test("button-icons preserve names, direction and loading dimensions", async ({ page }) => {
  await render(page, 400, 300, { kind: "button-icons", appearance: "light" });
  const button = (name) => page.getByRole("button", { name, exact: true });

  await expect(button("Native").locator("svg")).toHaveCSS("width", "13px");
  await expect(page.getByRole("img", { name: "Check mark" })).toHaveCount(0);

  const approve = button("Approved");
  const rtl = button("Review changes");

  for (const control of [approve, rtl]) {
    const start = await control.locator('[data-side="start"]').boundingBox();
    const end = await control.locator('[data-side="end"]').boundingBox();

    expect(start.x < end.x).toBe(control === approve);
    expect(start.width).toBe(18);
    expect(end.width).toBe(18);
  }

  const before = await approve.boundingBox();

  await approve.press("Enter");
  await expect(approve).toBeDisabled();
  await expect(approve).toHaveAttribute("aria-busy", "true");
  await expect(approve.locator(":scope > span:first-child")).toHaveCSS("opacity", "0");
  await expect(approve.locator(".spinner")).toBeVisible();
  expect(await approve.boundingBox()).toEqual(before);
});

test("icon-button labels, keyboard activation and tooltip", async ({ page }) => {
  await render(page, 320, 380, { kind: "icon-button", appearance: "light" });
  const button = (name) => page.getByRole("button", { name, exact: true });

  await expect(button("Saving")).toBeDisabled();
  await expect(button("Saving")).toHaveAttribute("aria-busy", "true");
  await expect(button("Unavailable")).toBeDisabled();
  await expect(button("Read only")).toHaveAttribute("aria-disabled", "true");
  await expect(page.getByRole("img", { name: "Decorative" })).toHaveCount(0);
  const approve = button("Approve");

  await expect(approve).toHaveAttribute("aria-labelledby", "label");
  await expect(button("Next page")).toHaveAttribute("aria-label", "Next page");
  await expect(approve).toHaveAttribute("type", "button");
  await expect(approve.locator("svg")).toHaveCSS("width", "20px");
  await approve.press("Enter");
  await expect(approve).toHaveAttribute("aria-pressed", "true");
  await approve.press("Space");
  await expect(approve).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Tab");
  await expect(button("Next page")).toBeFocused();
  await expect(page.getByRole("tooltip")).toBeVisible();
  await expect(button("Next page")).toHaveAccessibleDescription("Go to page 2");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toBeHidden();
  await expect(button("Next page")).toBeFocused();
});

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
