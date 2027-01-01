import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Checkbox group accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: [
      "tests/checkbox-group.fixture.jsx",
      "src/components/checkbox/checkbox.css",
      "src/styles/tokens/radius.css",
      "src/styles/tokens/roundness.css",
      "src/components/checkbox-group/checkbox-group.css",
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

  const box = (name) => page.getByRole("checkbox", { name, exact: true });
  const form = page.locator("form");
  const entries = () => form.evaluate((node) => [...new FormData(node)]);
  const output = async () => JSON.parse(await page.locator("output").innerText());

  await box("Read").waitFor();
  // Styled controls follow the nearest radius override, then the theme.
  await page.locator("body").evaluate((body) => {
    body.dataset.themeRoundness = "3";
    body.dataset.themeRadius = "md";
  });
  const radii = () => page.locator(".checkbox-indicator").evaluateAll(
    (nodes) => [...new Set(nodes.map((node) => getComputedStyle(node).borderRadius))],
  );

  assert.deepEqual(await radii(), ["6px"]);
  await form.evaluate((node) => {
    node.style.setProperty("--lcs-radius", "0px");
  });
  assert.deepEqual(await radii(), ["0px"]);
  await form.evaluate((node) => {
    node.style.removeProperty("--lcs-radius");
  });
  assert.deepEqual(await radii(), ["6px"]);
  await page.locator("body").evaluate((body) => {
    body.dataset.themeRadius = "none";
  });
  assert.deepEqual(await radii(), ["0px"]);

  const group = page.getByRole("group", { name: "Permissions" });

  assert.equal(await group.evaluate((node) => getComputedStyle(node).flexDirection), "row");
  assert.equal(await box("Read").getAttribute("data-variant"), "outlined");
  assert.equal(await box("Edit").getAttribute("data-variant"), "solid");
  assert.ok(await box("Yes").isDisabled());
  assert.ok(await box("Delete").isDisabled());
  assert.deepEqual(await entries(), [["permissions", "read"], ["channels", "email"]]);

  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Space");
  assert.ok(await box("Read").isChecked());
  assert.ok(await box("Edit").isChecked());
  assert.deepEqual(await entries(), [
    ["permissions", "read"], ["permissions", "edit"], ["channels", "email"],
  ]);
  await page.getByText("Read", { exact: true }).click();
  await box("Admin").click();
  assert.equal(await box("Admin").isChecked(), false);
  assert.deepEqual(await output(), { changes: [["read", "edit"], ["edit"]], edited: true });

  await box("SMS").click();
  await box("Extra").click();
  assert.deepEqual(await entries(), [
    ["permissions", "edit"], ["channels", "email"], ["channels", "sms"], ["extra", "on"],
  ]);

  await form.evaluate((node) => {
    node.addEventListener("reset", (event) => event.preventDefault(), { once: true });
  });
  await page.getByText("Reset").click();
  assert.ok(await box("Edit").isChecked());
  await page.getByText("Reset").click();
  await group.locator("input[value=read]:checked").waitFor();
  assert.deepEqual(await entries(), [
    ["permissions", "read"], ["channels", "email"], ["channels", "sms"],
  ]);
  assert.equal((await output()).changes.length, 2);
  assert.equal(await page.locator('.skeleton [data-skeleton="text"]').count(), 2);
  assert.ok(await page.locator('.skeleton [data-skeleton="block"]').isVisible());
});
