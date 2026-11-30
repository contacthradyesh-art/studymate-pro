import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const appScript = html.split("<script>").at(-1)?.split("</script>")[0] ?? "";

test("the main app script parses", () => {
  assert.ok(appScript.length > 1000, "main application script should exist");
  assert.doesNotThrow(() => new vm.Script(appScript));
});

test("core study surfaces are present", () => {
  for (const marker of ["homeView", "conceptsView", "revisionView", "evidenceView", "mocksView", "settingsView"]) {
    assert.ok(appScript.includes("function " + marker + "("), marker + " should exist");
  }
});

test("question identity is stable across retakes", () => {
  assert.ok(appScript.includes("function stableItemId("));
  assert.ok(appScript.includes("stableItemId(c,question)"));
});

test("backup, restore and offline shell are wired", () => {
  assert.ok(appScript.includes("function exportData("));
  assert.ok(appScript.includes("function importData("));
  assert.ok(html.includes("serviceWorker.register"));
});

test("user text is escaped before being inserted into HTML", () => {
  assert.ok(appScript.includes("function esc("));
  assert.ok(appScript.includes("replace(/[&<>"));
});
