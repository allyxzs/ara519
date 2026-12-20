import { test } from "node:test";
import assert from "node:assert/strict";
import { interpretCommand } from "../lib/command.ts";

test("unlocking always requires confirmation and is critical", () => {
  for (const phrase of ["destranque a porta", "abra a porta", "desarme o alarme"]) {
    const result = interpretCommand(phrase);
    assert.equal(result.requiresConfirmation, true, phrase);
    assert.ok(result.actions.every((a) => a.critical), phrase);
  }
});

test("locking is safe and needs no confirmation", () => {
  const result = interpretCommand("tranque a porta");
  assert.equal(result.requiresConfirmation, false);
  assert.equal(result.actions[0].id, "lock");
  assert.equal(result.actions[0].critical, false);
});

test("good night scene locks the door, never unlocks", () => {
  const result = interpretCommand("vou dormir");
  assert.equal(result.intent, "scene");
  assert.ok(result.actions.some((a) => a.id === "lock"));
  assert.ok(!result.actions.some((a) => a.id === "unlock"));
});

test("cinema scene dims lights and closes curtains", () => {
  const result = interpretCommand("modo cinema");
  assert.deepEqual(
    result.actions.map((a) => a.id),
    ["dim", "curtains", "ac"],
  );
});

test("ambiguous light request asks instead of acting", () => {
  const result = interpretCommand("ligue as luzes");
  assert.deepEqual(result.actions, []);
  assert.match(result.reply, /Quais luzes/);
});

test("unknown or empty commands produce no action", () => {
  for (const phrase of ["", "   ", "faça um café", "abra a janela"]) {
    const result = interpretCommand(phrase);
    assert.equal(result.intent, "clarify", phrase);
    assert.deepEqual(result.actions, [], phrase);
    assert.equal(result.requiresConfirmation, false, phrase);
  }
});

test("unlock wins over lock wording in the same phrase", () => {
  // Safety order: a critical intent must never be downgraded by later rules.
  const result = interpretCommand("destranque e depois tranque a porta");
  assert.equal(result.requiresConfirmation, true);
});
