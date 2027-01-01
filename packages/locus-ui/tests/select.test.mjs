import assert from "node:assert/strict";
import test from "node:test";
import { build } from "esbuild";
import { chromium } from "playwright-core";

test("Select accessibility in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: ["tests/select.fixture.jsx", "src/components/select/select.css", "src/components/portal/portal.css"],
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
  const combo = (name) => page.getByRole("combobox", { name, exact: true });
  const fruit = combo("Fruit");
  const city = combo("City");
  const list = page.getByRole("listbox");
  const option = (name) => page.getByRole("option", { name });
  const press = (key) => page.keyboard.press(key);
  const focused = (el) => el.evaluate((node) => node === document.activeElement);
  const values = () => page.locator("form").evaluate((form) => Object.fromEntries(new FormData(form)));
  const active = async (name) => {
    await list.waitFor();
    assert.ok(await focused(fruit));
    assert.equal(await fruit.getAttribute("aria-activedescendant"), await option(name).getAttribute("id"));
  };

  await fruit.waitFor();
  assert.equal(await page.getByRole("combobox").count(), 9);
  assert.equal(await fruit.innerText(), "Apple");
  assert.ok(await combo("Unavailable").isDisabled());
  assert.equal(await city.getAttribute("aria-required"), "true");
  assert.deepEqual(await values(), { fruit: "apple", city: "", number: "1" });

  await press("Tab");
  await press("Tab");
  await press("Enter");
  await active("Apple");
  assert.equal(await fruit.getAttribute("aria-controls"), "choices");
  assert.equal(await page.getByRole("listbox", { name: "Fruit" }).count(), 1);
  assert.equal(await page.getByRole("group", { name: "Orchard" }).count(), 1);
  assert.equal(await option("Apricot").getAttribute("aria-disabled"), "true");

  // Tab explores enabled options. Both exits discard the pending highlight.
  await press("Tab");
  await active("Banana");
  assert.equal(await option("Apple").getAttribute("aria-selected"), "true");
  assert.equal(await option("Banana").getAttribute("aria-selected"), "false");
  await press("Shift+Tab");
  await active("Apple");
  await press("Shift+Tab");
  assert.ok(await focused(page.getByText("Before")));
  assert.equal(await list.count(), 0);
  await press("Tab");
  await press("Space");
  await press("Tab");
  await press("Tab");
  await active("Blueberry");
  await press("Tab");
  assert.ok(await focused(page.getByText("After")));
  assert.equal(await list.count(), 0);
  assert.equal((await values()).fruit, "apple");
  assert.equal(await page.locator("output").innerText(), "0");

  await press("Shift+Tab");
  await press("ArrowDown");
  await press("ArrowUp");
  await active("Blueberry");
  await press("ArrowDown");
  await active("Apple");
  await press("b");
  await active("Banana");
  await press("l");
  await active("Blueberry");
  await press("Escape");
  assert.equal(await fruit.innerText(), "Apple");
  assert.equal(await fruit.getAttribute("aria-activedescendant"), null);
  await press("b");
  await active("Banana");
  await press("b");
  await active("Blueberry");
  await press("Home");
  await press("Tab");
  await press("Enter");
  assert.equal((await values()).fruit, "banana");
  assert.equal(await fruit.innerText(), "Banana");
  assert.equal(await page.locator("output").innerText(), "1");

  await fruit.click();
  await list.waitFor();
  await option("Apricot").click({ force: true });
  await active("Banana");
  await option("Apple").click();
  assert.equal((await values()).fruit, "apple");
  assert.ok(await focused(fruit));
  await fruit.click();
  await page.getByText("Before").click();
  assert.ok(await focused(page.getByText("Before")));
  assert.equal(await list.count(), 0);

  await page.getByText("Submit").click();
  assert.ok(await focused(city));
  assert.equal(await city.getAttribute("aria-invalid"), "true");
  await press("ArrowUp");
  await list.waitFor();
  assert.equal(await city.getAttribute("aria-activedescendant"), await option("Ottawa").getAttribute("id"));
  assert.equal(await city.getAttribute("data-variant"), null);
  assert.equal(await list.evaluate((el) => getComputedStyle(el).boxShadow), "none");
  await press("Space");
  assert.equal((await values()).city, "ottawa");
  assert.equal(await city.getAttribute("aria-invalid"), null);
  await press("Tab");
  assert.ok(await focused(combo("Number")));
  await press("End");
  await list.waitFor();
  assert.ok(await page.locator(".select-viewport").evaluate((el) => el.scrollTop > 0));
  await press("Enter");
  assert.equal((await values()).number, "39");
  await page.getByText("Reset").click();
  assert.deepEqual(await values(), { fruit: "apple", city: "", number: "1" });
  assert.equal(await city.innerText(), "Choose a city");

  for (const position of ["top", "bottom", "left", "right", "inside"]) {
    const label = page.getByText(position, { exact: true });
    const trigger = combo(position);

    assert.equal(await label.evaluate((node) => node.closest("label").htmlFor), await trigger.getAttribute("id"));
    await label.click();
    await list.waitFor();
    assert.ok(await focused(trigger));
    await press("Tab");
    assert.equal(await trigger.getAttribute("aria-activedescendant"), await option("Second").getAttribute("id"));
    await press("Escape");
    assert.equal(await trigger.innerText(), "Choose");
  }
});
