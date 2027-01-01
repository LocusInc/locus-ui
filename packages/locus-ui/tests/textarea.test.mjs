import { build } from "esbuild";
import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright-core";

test("TextArea and Input in Chrome", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });

  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const { outputFiles } = await build({
    entryPoints: [
      "tests/textarea.fixture.jsx",
      "src/components/input/input.css",
      "src/components/textarea/textarea.css",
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

  const field = (name) => page.getByRole("textbox", { name, exact: true });
  const click = (name) => page.getByRole("button", { name }).click();
  const note = field("Note");
  const reason = field("Explanation");
  const height = async () => (await reason.boundingBox()).height;
  const form = page.locator("form");

  await reason.waitFor();
  assert.equal(await field("Author").getAttribute("type"), "email");
  assert.equal(await field("Author").getAttribute("size"), "12");
  assert.ok(await field("Author").getAttribute("aria-describedby"));
  assert.equal(await note.inputValue(), "Sheet A");
  assert.equal(await note.getAttribute("rows"), "2");
  assert.equal(await field("Disabled").getAttribute("rows"), "3");
  assert.equal(await note.getAttribute("data-auto-grow"), null);
  assert.equal(await reason.getAttribute("data-auto-grow"), "true");
  assert.equal(await page.locator("textarea:is([autogrow], [maxrows], [showcount])").count(), 0);
  assert.equal(await page.locator(".input-slot-content").innerText(), "#");
  assert.ok(await page.getByText("43 characters remaining").isVisible());
  assert.ok(await field("Disabled").isDisabled());
  const label = page.getByText("Disabled", { exact: true });
  const labelBefore = await label.boundingBox();
  const disabledBefore = await field("Disabled").boundingBox();

  await field("Read-only note").evaluate((node) => {
    node.style.height = "320px";
  });
  assert.deepEqual(await label.boundingBox(), labelBefore);
  assert.deepEqual(await field("Disabled").boundingBox(), disabledBefore);
  assert.equal(await field("Drawing").isEditable(), false);
  assert.ok(await form.evaluate((node) => node.checkValidity()));
  await click("Defer");
  assert.equal(await form.evaluate((node) => node.checkValidity()), false);
  await click("Focus");
  assert.ok(await reason.evaluate((node) => node === document.activeElement));
  const initial = await height();

  await page.keyboard.type("A-12");
  await page.keyboard.press("Enter");
  await page.keyboard.type("Review");
  await click("Validate");
  assert.equal(await reason.inputValue(), "A-12\nReview");
  assert.equal(await reason.getAttribute("aria-invalid"), "true");
  assert.equal(
    await reason.getAttribute("aria-describedby"),
    "external reason-description reason-error reason-count",
  );

  const pasted = "Line one\nLine two\nLine three";

  await note.fill(pasted);
  await note.selectText();
  await page.keyboard.press("ControlOrMeta+c");
  await reason.focus();
  await reason.press("ControlOrMeta+a");
  await reason.press("ControlOrMeta+v");
  assert.equal(await reason.inputValue(), pasted);
  assert.ok((await height()) > initial);

  await reason.fill("x".repeat(1000));
  await reason.press("End");
  await page.keyboard.type("X");
  assert.equal(await reason.inputValue(), "x".repeat(1000));
  assert.ok(
    await page.getByText("0 characters remaining", { exact: true }).isVisible(),
  );
  const lineHeight = await reason.evaluate((node) =>
    parseFloat(getComputedStyle(node).lineHeight),
  );

  assert.equal(await height(), initial + 2 * lineHeight);
  assert.ok(
    await reason.evaluate((node) => node.scrollHeight > node.clientHeight),
  );
  assert.ok(
    await form.evaluate((node) => node.scrollWidth <= node.clientWidth),
  );
  await click("Save");
  assert.equal(await page.getByRole("alert").innerText(), "Save failed");
  assert.equal(await reason.inputValue(), "x".repeat(1000));
  assert.deepEqual(
    await form.evaluate((node) => Object.fromEntries(new FormData(node))),
    {
      author: "",
      note: pasted,
      reason: "x".repeat(1000),
      drawing: "A-12",
    },
  );
  await reason.fill("Short");
  assert.equal(await height(), initial);
  await click("Reset");
  await page.getByText("43 characters remaining").waitFor();
  assert.equal(await note.inputValue(), "Sheet A");
  assert.equal(await reason.inputValue(), "Short");
  assert.ok(
    await page.locator('.skeleton [data-skeleton="block"]').isVisible(),
  );
  assert.equal(
    await page.locator('.skeleton [data-skeleton="text"]').count(),
    2,
  );
});
