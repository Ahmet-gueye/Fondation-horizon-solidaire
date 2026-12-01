import { test } from "node:test";
import assert from "node:assert/strict";
import { parseAmount, pledgeMotif, pledgeReference, validatePledge } from "../src/lib/promesses/model.ts";
import { isPublicPartner, validatePartner } from "../src/lib/partenaires/model.ts";

const opts = { allocations: ["general", "campagne:rentree-2027"], methods: ["virement" as const] };
const ok = { amount: "10 000", method: "virement", allocation: "campagne:rentree-2027", firstName: "Awa", lastName: "Diop", email: "awa@example.com", phone: "+221 77 000 00 00", consent: true };

test("intention de don : montant saisi avec espaces", () => {
  assert.equal(parseAmount("25 000"), 25000);
  assert.equal(parseAmount(2500), 2500);
  assert.equal(parseAmount("12,5"), null);
});

test("intention de don : données valides acceptées", () => {
  const r = validatePledge(ok, opts);
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.data.amount, 10000);
});

test("intention de don : moyen indisponible, campagne inconnue, montant trop faible, consentement absent", () => {
  const r = validatePledge({ ...ok, method: "wave", allocation: "campagne:inconnue", amount: "100", consent: false }, opts);
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ["allocation", "amount", "consent", "method"]);
});

test("intention de don : référence et motif lisibles", () => {
  assert.match(pledgeReference(), /^HS-[A-HJ-NP-Z2-9]{6}$/);
  assert.equal(pledgeMotif("HS-ABC234", "Ndiayé"), "DON HS-ABC234 NDIAYE");
  assert.ok(pledgeMotif("HS-ABC234", "x".repeat(80)).length <= 40);
});

test("partenaire : affichage public seulement avec accord écrit", () => {
  const refused = validatePartner({ name: "Coopérative", category: "association", visible: true, consent: false });
  assert.equal(refused.ok, false);
  const accepted = validatePartner({ name: "Coopérative", category: "association", url: "exemple.sn", visible: true, consent: true });
  assert.equal(accepted.ok, true);
  if (accepted.ok) assert.equal(accepted.data.url, "https://exemple.sn");
  assert.equal(isPublicPartner({ visible: true, consent: false }), false);
  assert.equal(isPublicPartner({ visible: true, consent: true }), true);
});
