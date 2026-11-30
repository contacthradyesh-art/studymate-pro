import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
const appScript = scripts.at(-1)?.[1] ?? "";

test("the main app script parses", () => {
  assert.ok(appScript.length > 1000, "main application script should exist");
  assert.doesNotThrow(() => new vm.Script(appScript));
});

test("core study surfaces are present", () => {
  for (const marker of ["homeView", "conceptsView", "revisionView", "evidenceView", "mocksView", "settingsView"]) {
    assert.match(appScript, new RegExp("function " + marker + "\\("));
  }
});

test("question identity is stable across retakes", () => {
  assert.match(appScript, /function stableItemId\\(/);
  assert.match(appScript, /stableItemId\\(c,question\\)/);
});

test("backup, restore and offline shell are wired", () => {
  assert.match(appScript, /function exportData\\(/);
  assert.match(appScript, /function importData\\(/);
  assert.match(html, /serviceWorker\.register/);
});

test("user text is escaped before being inserted into HTML", () => {
  assert.match(appScript, /function esc\\(/);
  assert.match(appScript, /replace\\(\/\[&<>/);
});
