import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Radio button accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: [
      "tests/radio.fixture.jsx",
      "src/components/radio/radio.css",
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
  const mark = (name) => radio(name).locator("+ .radio-indicator");
  const dotWidth = async (name) => (await mark(name).locator(".radio-dot").boundingBox()).width;
  const form = page.locator("form");
  const frequency = () => form.evaluate((node) => new FormData(node).get("frequency"));

  await radio("Daily").waitFor();
  assert.equal(await page.getByRole("radio").count(), 6);
  assert.equal(await frequency(), "daily");
  assert.equal(await mark("Native").count(), 0);
  assert.equal(await form.evaluate((node) => node.checkValidity()), false);
  assert.equal(await radio("Weekly").getAttribute("id"), "weekly");
  assert.equal((await mark("Weekly").boundingBox()).width, 16);
  assert.ok((await radio("Weekly").boundingBox()).width >= 24);

  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  assert.ok(await radio("Weekly").isChecked());
  assert.equal(await frequency(), "weekly");
  assert.equal(await dotWidth("Daily"), 0);
  assert.ok(await dotWidth("Weekly") > 0);
  assert.equal(await mark("Weekly").evaluate((el) => getComputedStyle(el).outlineStyle), "solid");

  await page.getByText("Daily", { exact: true }).click();
  assert.ok(await radio("Daily").isChecked());
  await radio("Weekly").click();
  await radio("Native").click();
  assert.ok(await form.evaluate((node) => node.checkValidity()));
  await radio("B").click();
  assert.equal(await page.locator("output").innerText(), "B");
  assert.equal(await radio("A").isChecked(), false);
  await page.getByText("Reset").click();
  assert.ok(await radio("B").isChecked());
  assert.equal(await frequency(), "daily");
  assert.ok(await dotWidth("Daily") > 0);
  assert.equal(await dotWidth("Weekly"), 0);

  const skeleton = page.locator(".skeleton");

  assert.ok(await skeleton.locator('[data-skeleton="text"]').isVisible());
  assert.ok(await skeleton.locator('[data-skeleton="block"]').isVisible());
  assert.equal(await skeleton.locator(".radio-dot").evaluate(
    (node) => getComputedStyle(node).opacity,
  ), "0");
});
