import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Tabs accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: [
      "tests/tabs.fixture.jsx",
      "src/components/tabs/tabs.css",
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

  const tab = (name) => page.getByRole("tab", { name });
  const panel = page.getByRole("tabpanel");
  const press = (key) => page.keyboard.press(key);
  const selected = (name) => tab(name).getAttribute("aria-selected");
  const focused = (name) => tab(name).evaluate((el) => el === document.activeElement);
  const visibleInList = (name) => tab(name).evaluate((node) => {
    const row = node.parentElement.getBoundingClientRect();
    const box = node.getBoundingClientRect();

    return box.left >= row.left - 1 && box.right <= row.right + 1;
  });

  await tab("Model").waitFor();
  assert.equal(await panel.count(), 2);
  assert.equal(await selected("Model"), "true");
  assert.ok(await tab("Locked").isDisabled());
  assert.equal(await tab("Model").locator(".tabs-count").innerText(), "0");
  assert.notEqual(await tab("Model").getAttribute("id"), await tab("View").getAttribute("id"));

  for (const trigger of await page.getByRole("tab").all()) {
    assert.ok(await trigger.evaluate((node) => {
      const content = document.getElementById(node.getAttribute("aria-controls"));

      return content.getAttribute("aria-labelledby") === node.id &&
        content.hidden === (node.getAttribute("aria-selected") !== "true");
    }));
  }

  await press("Tab");
  assert.ok(await focused("Model"));
  await press("ArrowRight");
  assert.equal(await selected("Drawings"), "true");
  await press("ArrowRight");
  assert.ok(await focused("Notes"));
  assert.ok(await visibleInList("Notes"));
  await press("ArrowRight");
  assert.ok(await focused("Model"));
  await press("End");
  assert.equal(await selected("Notes"), "true");
  await press("Home");
  assert.equal(await selected("Model"), "true");

  const search = page.getByRole("textbox", { name: "Find drawing" });

  await search.fill("A-12");
  const viewer = page.getByRole("tabpanel", { name: "Model" });

  assert.equal(await viewer.getAttribute("tabindex"), "-1");
  await viewer.evaluate((node) => { node.scrollTop = 95; });
  await tab("Model").focus();
  await press("Tab");
  assert.ok(await focused("Drawings"));
  await press("Tab");
  assert.ok(await focused("Notes"));
  assert.equal(await selected("Model"), "true");
  await press("Shift+Tab");
  assert.ok(await focused("Drawings"));
  await press("Enter");
  assert.equal(await search.count(), 0);
  assert.equal(await page.getByRole("tabpanel", { name: "Drawings" }).getAttribute("tabindex"), "0");
  assert.equal(await page.locator('[role="tabpanel"][hidden]:not([tabindex="-1"])').count(), 0);
  await press("Tab");
  assert.ok(await focused("Notes"));
  await press("Tab");
  assert.ok(await page.getByRole("tabpanel", { name: "Drawings" }).evaluate(
    (el) => el === document.activeElement,
  ));
  await page.getByText("Update count").click();
  await page.waitForFunction(() => {
    const row = document.querySelector('[aria-label="Review"]');
    const active = row.querySelector('[aria-selected="true"]');

    return active.getBoundingClientRect().right <= row.getBoundingClientRect().right + 1;
  });
  assert.ok(await visibleInList("Drawings"));
  await tab("Model").click();
  assert.equal(await search.inputValue(), "A-12");
  assert.equal(await viewer.evaluate((node) => node.scrollTop), 95);

  await tab("View").focus();
  await press("ArrowRight");
  assert.ok(await focused("Edit"));
  assert.equal(await selected("View"), "true");
  assert.equal(await page.locator('[aria-label="Draft"]').count(), 0);
  await press("Enter");
  assert.equal(await selected("Edit"), "true");
  await press("ArrowLeft");
  assert.equal(await selected("Edit"), "true");
  await press("Space");
  assert.equal(await selected("Edit"), "true");
  await press("Enter");
  assert.equal(await selected("View"), "true");
  assert.equal(await page.locator("output").innerText(), "notes,model");
  assert.ok(await page.locator(".skeleton .tabs-trigger").isVisible());
});
