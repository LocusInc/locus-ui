import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import test from "node:test";
import { build } from "vite";

test("the packed library supports Vite, TypeScript and CommonJS consumers", async (t) => {
  // Keep peer dependencies available while resolving the library from the tarball.
  const root = mkdtempSync(join(process.cwd(), ".consumer-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const library = join(root, "node_modules/@locus-ui/components");
  mkdirSync(library, { recursive: true });
  const archive = execFileSync("npm", ["pack", "--silent", "--pack-destination", root], {
    encoding: "utf8",
  }).trim();
  execFileSync("tar", ["-xf", join(root, archive), "-C", library, "--strip-components=1"]);

  const entry = join(root, "main.ts");
  writeFileSync(join(root, "package.json"), JSON.stringify({ type: "module" }));
  writeFileSync(entry, `
    import { Button, type ThemeAppearance } from "@locus-ui/components";

    export const appearance: ThemeAppearance = "dark";
    export const control: typeof Button = Button;
  `);

  const require = createRequire(entry);
  execFileSync(process.execPath, [
    require.resolve("typescript/bin/tsc"),
    "--noEmit", "--strict", "--skipLibCheck", "--module", "esnext",
    "--moduleResolution", "bundler", "--target", "esnext", entry,
  ], { cwd: root, stdio: "inherit" });

  assert.ok(require("@locus-ui/components").Button);

  const result = await build({
    root,
    configFile: false,
    logLevel: "error",
    build: {
      write: false,
      lib: { entry, formats: ["es"], fileName: "consumer" },
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.code === "MISSING_EXPORT") {
            throw new Error(warning.message);
          }

          warn(warning);
        },
      },
    },
  });

  const modules = [result].flat()
    .flatMap((bundle) => bundle.output)
    .filter((file) => file.type === "chunk")
    .flatMap((chunk) => Object.keys(chunk.modules));

  assert.ok(modules.includes(join(library, "dist/components/button/button.mjs")));
  assert.ok(!modules.some((id) => id.includes("/components/dropdown/")));
});
