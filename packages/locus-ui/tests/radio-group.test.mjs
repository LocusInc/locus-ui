import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Radio group accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: [
      "tests/radio-group.fixture.jsx",
      "src/components/radio/radio.css",
      "src/components/radio-group/radio-group.css",
      "src/components/skeleton/skeleton.css",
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

  const radio = (name) => page.getByRole("radio", { name, exact: true });
  const form = page.locator("form");
  const entries = () => form.evaluate((node) => [...new FormData(node)]);
  const plan = page.getByRole("radiogroup", { name: "Plan" });

  await radio("Basic").waitFor();
  assert.equal(await plan.getAttribute("aria-orientation"), "horizontal");
  assert.equal(await radio("Basic").getAttribute("data-variant"), "outlined");
  assert.equal(await radio("Pro").getAttribute("data-variant"), "solid");
  assert.deepEqual(await entries(), [["plan", "basic"], ["color", "blue"]]);
  assert.ok(await radio("Yes").isDisabled());
  assert.equal(await form.evaluate((node) => node.checkValidity()), false);

  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  assert.ok(await radio("Pro").isChecked());
  assert.equal(await radio("Basic").isChecked(), false);
  assert.equal(await page.locator("output").innerText(), "pro");
  await page.getByText("Basic", { exact: true }).click();
  assert.equal(await page.locator("output").innerText(), "pro,basic");
  await radio("Pro").click();
  await radio("Red").click();
  assert.deepEqual(await entries(), [["plan", "pro"], ["color", "red"]]);

  await radio("One").click();
  await radio("Two").click();
  assert.ok(await radio("One").isChecked());
  assert.ok(await radio("Two").isChecked());
  assert.ok(await form.evaluate((node) => node.checkValidity()));

  await page.getByText("Reset").click();
  assert.deepEqual(await entries(), [["plan", "basic"], ["color", "red"]]);
  assert.equal(await page.locator('.skeleton [data-skeleton="text"]').count(), 2);
  assert.ok(await page.locator('.skeleton [data-skeleton="block"]').isVisible());
});
