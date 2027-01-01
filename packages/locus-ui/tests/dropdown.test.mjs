import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Dropdown accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: [
      "tests/dropdown.fixture.jsx",
      "src/components/dropdown/dropdown.css",
      "src/components/portal/portal.css",
    ],
    bundle: true,
    write: false,
    outdir: "out",
    jsx: "automatic",
  });

  await page.setContent('<div id="root"></div>');

  for (const file of outputFiles) {
    if (file.path.endsWith(".css")) {
      await page.addStyleTag({ content: file.text });
    } else {
      await page.addScriptTag({ content: file.text });
    }
  }

  page.setDefaultTimeout(3000);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const item = (name) => page.getByRole("menuitem", { name, exact: true });
  const menu = (name) => page.getByRole("menu", { name, exact: true });
  const press = (key) => page.keyboard.press(key);
  const actions = button("Actions");
  const calls = () => page.evaluate(() => window.calls);

  async function focused(locator) {
    await locator.waitFor();
    assert.ok(
      await locator.evaluate((node) => node === document.activeElement),
      String(locator),
    );
  }

  await focused(menu("Empty"));
  assert.equal(await menu("Empty").getAttribute("data-variant"), null);
  await press("Escape");
  await focused(button("Empty"));
  await button("Cancel").click();
  assert.equal(await page.getByRole("menu").count(), 0);

  assert.equal(await actions.getAttribute("aria-expanded"), "false");
  assert.equal(await actions.getAttribute("aria-controls"), null);
  assert.equal(await actions.getAttribute("aria-haspopup"), "menu");
  assert.ok(
    await actions.evaluate(
      (node) =>
        window.childRef.current === node &&
        window.triggerRef.current === node &&
        node.matches(".child.trigger"),
    ),
  );
  await actions.click();
  await focused(item("Edit"));
  assert.deepEqual(await calls(), ["Actions", "trigger"]);
  assert.equal(await actions.getAttribute("aria-controls"), "choices");
  assert.equal(
    await menu("Actions").getAttribute("aria-labelledby"),
    "actions",
  );
  assert.equal(await page.getByRole("separator").count(), 1);
  assert.equal(await menu("Actions").locator('[tabindex="0"]').count(), 1);
  await item("Archive").click({ force: true });
  await item("Unavailable").hover();
  assert.equal(
    await item("Unavailable").getAttribute("aria-expanded"),
    "false",
  );
  await item("Edit").focus();
  await press("ArrowUp");
  await focused(item("Delete"));
  await press("ArrowDown");
  await focused(item("Edit"));
  await press("e");
  await focused(item("Export"));
  await press("e");
  await focused(item("Send"));
  await press("Enter");
  await focused(item("Send"));
  await press("Home");
  await press("e");
  await press("m");
  await focused(item("Send"));
  await press("Shift+Tab");
  await focused(item("Export"));
  await press("Tab");
  await focused(item("Send"));
  await press("End");
  await press("Tab");
  await focused(button("After"));
  assert.deepEqual(await calls(), ["Actions", "trigger"]);
  await press("Shift+Tab");
  await press("Space");
  await focused(item("Edit"));
  await press("Space");
  await focused(item("Edit"));
  await press("Shift+Tab");
  await focused(button("Before"));
  await press("Tab");
  await press("ArrowUp");
  await focused(item("Delete"));
  await press("Enter");
  await focused(actions);
  assert.deepEqual(await calls(), ["Actions", "trigger", "*Edit", "Delete"]);

  await press("ArrowDown");
  await focused(item("Edit"));
  await press("ArrowDown");
  await focused(item("Export"));

  for (const key of ["ArrowLeft", "Escape"]) {
    await press("ArrowRight");
    await focused(item("CSV"));
    assert.equal(
      await item("Export").getAttribute("aria-controls"),
      await menu("Export").getAttribute("id"),
    );
    await press(key);
    await focused(item("Export"));
    assert.equal(await page.getByRole("menu").count(), 1);
  }

  await press("Enter");
  await focused(item("CSV"));
  await press("Enter");
  await focused(actions);
  assert.equal(await page.getByRole("menu").count(), 0);
  assert.equal((await calls()).at(-1), "CSV");

  await press("Enter");
  await focused(item("Edit"));
  await press("End");
  await press("ArrowUp");
  await press("Space");
  await focused(button("After"));
  await actions.click();
  await focused(item("Edit"));
  await button("Before").click();
  await focused(button("Before"));
  assert.equal(await page.getByRole("menu").count(), 0);

  const filters = button("Filters");

  assert.equal(await filters.getAttribute("aria-haspopup"), null);
  await filters.click();
  const input = page.getByRole("textbox");

  await focused(input);
  await press("ArrowDown");
  await press("a");
  assert.equal(await input.inputValue(), "a");
  await press("Tab");
  await press("Escape");
  await focused(button("Apply"));
  await press("Tab");
  await focused(button("Empty"));
  await filters.click();
  await focused(input);
  await press("Escape");
  await focused(filters);

  await actions.evaluate((node) => (node.dir = "rtl"));
  await actions.focus();
  await press("Enter");
  await focused(item("Edit"));
  await press("ArrowDown");
  await press("ArrowLeft");
  await focused(item("CSV"));
  await press("ArrowRight");
  await focused(item("Export"));
  await item("Export").hover();
  await focused(item("CSV"));
  await item("Edit").hover();
  await focused(item("Edit"));
  assert.equal(await page.getByRole("menu").count(), 1);
  await press("Escape");

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await actions.focus();
  await press("Enter");
  await focused(item("Edit"));
  assert.deepEqual(
    await item("Edit").evaluate((node) => {
      const style = getComputedStyle(node);

      return [style.outlineWidth, style.animationName, node.offsetHeight >= 24];
    }),
    ["2px", "none", true],
  );
});
