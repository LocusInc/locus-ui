import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Switch accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: ["tests/switch.fixture.jsx", "src/components/switch/switch.css"],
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

  const control = (name) => page.getByRole("switch", { name, exact: true });
  const track = (name) => control(name).locator("+ .switch-container");
  const thumb = (name) => track(name).locator(".switch-indicator");
  const press = (key) => page.keyboard.press(key);
  const focused = (name) => control(name).evaluate((el) => el === document.activeElement);
  const entries = () => page.locator("form").evaluate((form) => [...new FormData(form)]);
  const style = (el, key) => el.evaluate((node, prop) => getComputedStyle(node)[prop], key);

  await control("Sync").waitFor();
  assert.equal(await page.getByRole("switch").count(), 7);
  assert.equal(await page.locator('input[type="checkbox"]').count(), 7);
  assert.equal(await page.locator('input[type="hidden"]').count(), 0);
  assert.equal(await style(control("Sync"), "opacity"), "1");
  assert.equal(await track("Sync").count(), 0);
  assert.equal(await control("Sync").evaluate((el) => el.validity.valueMissing), true);
  assert.equal(await control("Alerts").getAttribute("id"), "alerts");
  assert.equal(await style(control("Alerts"), "opacity"), "0");
  assert.equal(await track("Auto-save").count(), 1);
  assert.deepEqual(await entries(), [["fixed", "on"], ["audio", "on"]]);

  await press("Tab");
  assert.ok(await focused("Sync"));
  await press("Space");
  assert.ok(await control("Sync").isChecked());
  assert.ok(await page.locator("form").evaluate((form) => form.checkValidity()));
  await press("Tab");
  assert.ok(await focused("Alerts"));
  assert.equal(await style(track("Alerts"), "outlineStyle"), "solid");
  await press("Enter");
  assert.equal(await control("Alerts").isChecked(), false);
  const off = await thumb("Alerts").boundingBox();

  await press("Space");
  assert.ok((await thumb("Alerts").boundingBox()).x > off.x);
  assert.deepEqual(await entries(), [
    ["sync", "on"],
    ["notifications", "alerts"],
    ["fixed", "on"],
    ["audio", "on"],
  ]);

  await press("Tab");
  assert.ok(await focused("Fixed"));
  assert.ok(await control("Disabled").isDisabled());
  assert.equal(await control("Fixed").getAttribute("aria-readonly"), "true");
  await press("Space");
  assert.ok(await control("Fixed").isChecked());
  await page.getByText("Fixed", { exact: true }).click();
  assert.ok(await control("Fixed").isChecked());

  await press("Tab");
  assert.ok(await focused("Audio"));
  await press("Space");
  assert.equal(await control("Audio").isChecked(), false);
  await page.getByText("Alerts", { exact: true }).click();
  assert.equal(await control("Alerts").isChecked(), false);
  await control("Alerts").click();
  assert.ok(await control("Alerts").isChecked());
  assert.equal(await page.locator("output").innerText(), "3");
  await page.getByText("Reset").click();
  assert.ok(await control("Audio").isChecked());
  assert.equal(await control("Sync").isChecked(), false);
  assert.ok(await control("Alerts").isChecked());
  await page.getByText("Focus alerts").click();
  assert.ok(await focused("Alerts"));
  await control("Locked").click();
  assert.equal(await control("Locked").isChecked(), false);

  const size = await control("Audio").boundingBox();

  assert.ok(size.width >= 24 && size.height >= 24);
  assert.equal(await style(track("Audio"), "transitionDuration"), "0s");
  assert.equal(await style(thumb("Audio"), "transitionDuration"), "0s");

  for (const [name, axis, before] of [
    ["Alerts", "x", true],
    ["Audio", "x", false],
    ["Disabled", "y", true],
    ["Fixed", "y", false],
  ]) {
    const label = await page.getByText(name, { exact: true }).boundingBox();
    const toggle = await control(name).boundingBox();

    assert.equal(label[axis] < toggle[axis], before, name);
  }

  await page.emulateMedia({ forcedColors: "active" });
  await press("Shift+Tab");
  assert.ok(await focused("Auto-save"));
  assert.equal(await style(track("Auto-save"), "outlineWidth"), "2px");
  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send("Accessibility.getFullAXTree");
  const switches = nodes.filter((node) => node.role?.value === "switch");

  assert.equal(switches.length, 7);
  const alerts = switches.find((node) => node.name?.value === "Alerts");

  assert.equal(alerts.properties.find((prop) => prop.name === "checked").value.value, "true");
});
