import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Checkbox accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: ["tests/checkbox.fixture.jsx", "src/components/checkbox/checkbox.css"],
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

  const box = (name) => page.getByRole("checkbox", { name, exact: true });
  const press = (key) => page.keyboard.press(key);
  const focused = (name) => box(name).evaluate((el) => el === document.activeElement);
  const entries = () => page.locator("form").evaluate((form) => [...new FormData(form)]);
  const style = (el, key) => el.evaluate((node, prop) => getComputedStyle(node)[prop], key);
  const mark = (name) => box(name).locator("+ .checkbox-indicator");

  await box("Terms").waitFor();
  assert.equal(await page.getByRole("checkbox").count(), 7);
  assert.equal(await page.locator('input[type="hidden"]').count(), 0);
  assert.equal(await style(box("Terms"), "opacity"), "1");
  assert.equal(await mark("Terms").count(), 0);
  assert.equal(await box("Terms").evaluate((el) => el.validity.valueMissing), true);
  assert.equal(await box("Edit").getAttribute("id"), "edit");
  assert.equal(await style(box("Edit"), "opacity"), "0");
  assert.deepEqual(await entries(), [["fixed", "on"], ["permissions", "read"]]);

  await press("Tab");
  assert.ok(await focused("Terms"));
  await press("Space");
  assert.ok(await box("Terms").isChecked());
  assert.ok(await page.locator("form").evaluate((form) => form.checkValidity()));
  await press("Tab");
  assert.ok(await focused("Edit"));
  assert.equal(await style(mark("Edit"), "outlineStyle"), "solid");
  await press("Space");
  assert.deepEqual(await entries(), [
    ["terms", "on"], ["permissions", "edit"], ["fixed", "on"], ["permissions", "read"],
  ]);
  await press("Tab");
  assert.ok(await focused("Fixed"));
  assert.ok(await box("Disabled").isDisabled());
  assert.equal(await box("Fixed").getAttribute("aria-readonly"), "true");
  await press("Space");
  assert.ok(await box("Fixed").isChecked());
  await page.getByText("Fixed", { exact: true }).click();
  assert.ok(await box("Fixed").isChecked());

  await press("Tab");
  assert.ok(await focused("Read"));
  await press("Space");
  assert.equal(await box("Read").isChecked(), false);
  await page.getByText("Edit", { exact: true }).click();
  assert.equal(await box("Edit").isChecked(), false);
  await box("Edit").click();
  assert.ok(await box("Edit").isChecked());
  assert.equal(await page.locator("output").innerText(), "3");
  await page.getByText("Reset").click();
  assert.ok(await box("Read").isChecked());
  await mark("Read").locator("svg").waitFor({ state: "attached", timeout: 2000 });
  assert.equal(await box("Terms").isChecked(), false);
  assert.ok(await box("Edit").isChecked());
  await page.getByText("Focus edit").click();
  assert.ok(await focused("Edit"));

  await box("Locked").click();
  assert.equal(await box("Locked").isChecked(), false);
  await box("Mixed").click();
  assert.ok(await box("Mixed").evaluate((el) => el.indeterminate));
  assert.ok((await box("Mixed").boundingBox()).width >= 24);
  assert.equal(await style(mark("Mixed"), "transitionDuration"), "0s");
  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send("Accessibility.getFullAXTree");
  const mixed = nodes.find((node) => node.name?.value === "Mixed");

  assert.equal(mixed.properties.find((prop) => prop.name === "checked").value.value, "mixed");

  for (const [name, side] of [["Edit", "left"], ["Fixed", "right"]]) {
    const label = await page.getByText(name, { exact: true }).boundingBox();
    const control = await box(name).boundingBox();

    assert.equal(label.x < control.x, side === "left");
  }

  await page.emulateMedia({ forcedColors: "active" });
  await press("Tab");
  await press("Shift+Tab");
  assert.equal(await style(mark("Mixed"), "outlineWidth"), "2px");
});
