import { test } from "node:test";
import assert from "node:assert/strict";
import { computeTotals, describeChanges, donsToCsv, inPeriod, nextReference, validateDonInput, type Don } from "../src/lib/dons/model.ts";
import { can } from "../src/lib/auth/roles.ts";

const base = { receivedOn: "2026-11-20", amount: "25 000", currency: "XOF", donorKind: "particulier", donorName: "Awa Diop", donorContact: "", bankReference: "VIR DON EDUCATION - AWA DIOP", allocation: "programme:education", note: "" };

test("dons : validation d'un virement", () => {
  const r = validateDonInput(base, "2026-11-30");
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.data.amount, 25000);
    assert.equal(r.data.amountXof, 25000);
  }
  const bad = validateDonInput({ ...base, amount: "-3", receivedOn: "2026-12-05", bankReference: "", allocation: "n'importe quoi" }, "2026-11-30");
  assert.ok(!bad.ok);
  if (!bad.ok) assert.deepEqual(Object.keys(bad.errors).sort(), ["allocation", "amount", "bankReference", "receivedOn"]);
  const anon = validateDonInput({ ...base, donorKind: "anonyme", donorName: "" }, "2026-11-30");
  assert.ok(anon.ok && anon.data.donorName === "");
  const eur = validateDonInput({ ...base, currency: "EUR", amount: 50, amountXof: "32 000" }, "2026-11-30");
  assert.ok(eur.ok && eur.data.amountXof === 32000);
});

test("dons : numérotation et historique", () => {
  assert.equal(nextReference([], 2026), "FHS-2026-0001");
  assert.equal(nextReference(["FHS-2026-0001", "FHS-2026-0009", "FHS-2025-0042"], 2026), "FHS-2026-0010");
  const r = validateDonInput(base, "2026-11-30");
  assert.ok(r.ok);
  if (r.ok) assert.equal(describeChanges(r.data, { ...r.data, amount: 30000, note: "x" }), "montant : 25000 → 30000, note");
});

test("dons : totaux, période et export sans formule", () => {
  const mk = (o: Partial<Don>) => ({ status: "verifie", amount: 1000, currency: "XOF", amountXof: 1000, receivedOn: "2026-11-01", allocation: "general", ...o }) as Don;
  const t = computeTotals([mk({}), mk({ status: "annule", amount: 999999, amountXof: 999999 }), mk({ currency: "EUR", amount: 10, amountXof: null, receivedOn: "2026-10-15", status: "enregistre" })]);
  assert.equal(t.count, 2);
  assert.equal(t.verifiedCount, 1);
  assert.equal(t.xof, 1000);
  assert.equal(t.xofMissing, 1);
  assert.deepEqual(t.byMonth.map((m) => m.month), ["2026-11", "2026-10"]);
  assert.ok(inPeriod({ receivedOn: "2026-11-01" }, "2026-11-01", "2026-11-30"));
  assert.ok(!inPeriod({ receivedOn: "2026-10-31" }, "2026-11-01", null));
  const csv = donsToCsv([{ ...mk({}), id: "fhs-2026-0001", version: 1, reference: "FHS-2026-0001", donorKind: "particulier", donorName: "=HYPERLINK(1)", donorContact: "", bankReference: "a;b", note: "", proofId: null, createdAt: "2026-11-02T10:00:00Z", createdBy: { id: "u", name: "Admin" }, verifiedAt: null, verifiedBy: null, cancelledAt: null, cancelReason: null, history: [] }], (a) => a);
  assert.ok(csv.startsWith("﻿"));
  assert.ok(csv.includes("'=HYPERLINK(1)"));
  assert.ok(csv.includes('"a;b"'));
});

test("dons : droits", () => {
  assert.ok(can("editeur", "dons.enregistrer"));
  assert.ok(!can("editeur", "dons.verifier"));
  assert.ok(can("admin", "dons.verifier"));
});
