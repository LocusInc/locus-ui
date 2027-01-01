import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Accordion accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: ["tests/accordion.fixture.jsx", "src/components/accordion/accordion.css"],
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

  const button = (name) => page.getByRole("button", { name, exact: true });
  const expanded = (name) => button(name).getAttribute("aria-expanded");
  const focused = () => page.evaluate(() => document.activeElement.textContent);
  const press = (key) => page.keyboard.press(key);

  await button("First").waitFor();

  for (const [name, level] of [["First", 3], ["Last", 4], ["Account", 2]]) {
    assert.equal(await page.getByRole("heading", { name, level }).count(), 1);
  }

  const panelId = await button("First").getAttribute("aria-controls");

  assert.ok(panelId);
  const panel = page.locator(`[id="${panelId}"]`);

  assert.equal(await panel.getAttribute("inert"), "");
  assert.equal(await panel.getAttribute("role"), null);
  const session = await page.context().newCDPSession(page);

  async function hasTextbox() {
    const { nodes } = await session.send("Accessibility.getFullAXTree");

    return nodes.some((node) => !node.ignored && node.role?.value === "textbox");
  }

  assert.equal(await hasTextbox(), false);
  assert.equal(await button("First").getAttribute("type"), "button");

  await press("Tab");
  assert.equal(await focused(), "First");
  const first = button("First");
  const style = (locator, property) =>
    locator.evaluate((el, key) => getComputedStyle(el)[key], property);

  assert.equal(await style(first, "outlineStyle"), "solid");
  assert.equal(await style(panel, "transitionDuration"), "0s");
  const icon = first.locator(".accordion-header-indicator > svg");

  assert.equal(await style(icon, "transitionDuration"), "0s");
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  assert.equal(await style(first, "outlineWidth"), "2px");
  await page.emulateMedia({ forcedColors: "none", reducedMotion: "reduce" });

  for (const [key, target] of [
    ["Tab", "Last"],
    ["Shift+Tab", "First"],
    ["ArrowUp", "Last"],
    ["ArrowDown", "First"],
    ["End", "Last"],
    ["Home", "First"],
  ]) {
    await press(key);
    assert.equal(await focused(), target);
  }

  await press("Enter");
  assert.equal(await expanded("First"), "true");
  assert.equal(await hasTextbox(), true);
  await press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement.tagName), "INPUT");
  await page.keyboard.type("Saved");
  await press("Shift+Tab");
  await press("Space");
  assert.equal(await expanded("First"), "false");
  await press("Enter");
  assert.equal(await page.getByRole("textbox").inputValue(), "Saved");
  await button("Last").click();
  assert.equal(await expanded("First"), "false");
  assert.equal(await expanded("Last"), "true");

  // Without a variant, the browser supplies the heading and button styles.
  const account = button("Account");
  const heading = page.getByRole("heading", { name: "Account" });

  assert.equal(await style(account, "display"), await style(button("Close"), "display"));
  assert.notEqual(await style(heading, "marginTop"), "0px");

  const region = page.getByRole("region", { name: "Account" });

  assert.equal(await style(region, "display"), "block");
  assert.equal(await region.getAttribute("id"), "account-panel");
  assert.equal(await region.getAttribute("aria-labelledby"), "account-header");
  assert.equal(await button("Account").getAttribute("aria-controls"), "account-panel");
  await button("Close").click();
  assert.equal(await focused(), "Account");
  assert.equal(await expanded("Account"), "false");
  assert.equal(await page.locator("#account-panel").isVisible(), false);
  await press("Space");
  assert.equal(await expanded("Account"), "true");
  assert.equal(await region.isVisible(), true);

  assert.equal(await expanded("One"), "true");
  assert.equal(await expanded("Two"), "true");
  await button("One").click();
  assert.equal(await expanded("One"), "false");
  assert.equal(await expanded("Two"), "true");
});
