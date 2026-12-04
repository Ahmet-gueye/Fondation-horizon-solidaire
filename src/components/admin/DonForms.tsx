"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { donCurrencies, donorKinds, type DonInput, type DonorKind } from "@/lib/dons/model";
import { FormMessage } from "./AdminForms";
import { adminApi } from "./api";

type Option = { value: string; label: string };
type Values = Omit<DonInput, "amount" | "amountXof"> & { amount: string; amountXof: string };

function Field({ label, hint, error, required, children }: { label: string; hint?: string; error?: string; required?: boolean; children: (id: string, describedBy?: string) => React.ReactNode }) {
  const id = useId();
  const describedBy = [hint ? `${id}-h` : null, error ? `${id}-e` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required ? <span className="req" aria-hidden="true"> *</span> : null}</label>
      {hint ? <p className="hint" id={`${id}-h`}>{hint}</p> : null}
      {children(id, describedBy)}
      {error ? <p className="field-error" id={`${id}-e`}>{error}</p> : null}
    </div>
  );
}

/** Formulaire d'enregistrement ou de correction d'un virement reçu. */
export function DonEditor({
  allocations,
  initial,
  donId,
  version,
  today,
}: {
  allocations: Option[];
  initial?: DonInput & { proofKind?: "pdf" | "image" | null };
  donId?: string;
  version?: number;
  today: string;
}) {
  const router = useRouter();
  const [v, setV] = useState<Values>({
    receivedOn: initial?.receivedOn ?? today,
    amount: initial ? String(initial.amount) : "",
    currency: initial?.currency ?? "XOF",
    amountXof: initial?.amountXof != null && initial.currency !== "XOF" ? String(initial.amountXof) : "",
    donorKind: initial?.donorKind ?? "particulier",
    donorName: initial?.donorName ?? "",
    donorContact: initial?.donorContact ?? "",
    bankReference: initial?.bankReference ?? "",
    allocation: initial?.allocation ?? "general",
    note: initial?.note ?? "",
    proofId: initial?.proofId ?? null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ tone: "error" | "success" | "info"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = <K extends keyof Values>(k: K) => (val: Values[K]) => setV((s) => ({ ...s, [k]: val }));

  async function upload(file: File) {
    setUploading(true);
    setMsg(null);
    const form = new FormData();
    form.append("file", file, file.name);
    try {
      const res = await fetch("/api/admin/dons/justificatifs", { method: "POST", body: form, credentials: "same-origin" });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string; proof?: { id: string } } | null;
      if (res.ok && data?.ok && data.proof) {
        set("proofId")(data.proof.id);
        setMsg({ tone: "info", text: "Justificatif importé. Pensez à enregistrer." });
      } else setMsg({ tone: "error", text: data?.message || (res.status === 413 ? "Fichier trop lourd (4 Mo maximum)." : "L'import a échoué.") });
    } catch {
      setMsg({ tone: "error", text: "Connexion impossible pendant l'import. Réessayez." });
    }
    setUploading(false);
  }

  return (
    <form
      className="form card"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErrors({});
        const payload = { ...v, amountXof: v.currency === "XOF" ? null : v.amountXof || null };
        const r = donId
          ? await adminApi(`/api/admin/dons/${donId}`, "PUT", { version, don: payload })
          : await adminApi<{ id: string; reference: string }>("/api/admin/dons", "POST", payload);
        setBusy(false);
        if (r.ok) {
          if (donId) {
            setMsg({ tone: "success", text: "Modifications enregistrées." });
            router.refresh();
          } else router.push(`/admin/dons/${(r as unknown as { id: string }).id}?nouveau=1`);
        } else {
          setErrors(r.errors ?? {});
          setMsg({ tone: "error", text: r.message });
        }
      }}
    >
      {msg ? <FormMessage tone={msg.tone}>{msg.text}</FormMessage> : null}
      <div className="form-row form-row-3">
        <Field label="Date du virement" hint="Date de crédit sur le relevé" error={errors.receivedOn} required>
          {(id, d) => <input id={id} type="date" max={today} value={v.receivedOn} onChange={(e) => set("receivedOn")(e.target.value)} aria-invalid={Boolean(errors.receivedOn)} aria-describedby={d} required />}
        </Field>
        <Field label="Montant reçu" hint="Nombre entier dans la devise du virement, espaces acceptés (ex. 10 000 000 000). Maximum : 10 milliards." error={errors.amount} required>
          {(id, d) => <input id={id} inputMode="numeric" value={v.amount} onChange={(e) => set("amount")(e.target.value)} aria-invalid={Boolean(errors.amount)} aria-describedby={d} required />}
        </Field>
        <Field label="Devise" hint="XOF pour un virement depuis le Sénégal, USD pour un virement international" error={errors.currency} required>
          {(id) => (
            <select id={id} value={v.currency} onChange={(e) => set("currency")(e.target.value as Values["currency"])}>
              {donCurrencies.map((c) => <option key={c} value={c}>{c === "XOF" ? "XOF (FCFA)" : c === "USD" ? "USD (dollar américain)" : c}</option>)}
            </select>
          )}
        </Field>
      </div>
      {v.currency !== "XOF" ? (
        <Field label="Montant crédité en FCFA" hint="Montant réellement crédité sur le compte, après conversion et frais (facultatif, mais nécessaire pour les totaux)" error={errors.amountXof}>
          {(id, d) => <input id={id} inputMode="numeric" value={v.amountXof} onChange={(e) => set("amountXof")(e.target.value)} aria-describedby={d} />}
        </Field>
      ) : null}
      <div className="form-row form-row-3">
        <Field label="Type de donateur" error={errors.donorKind} required>
          {(id) => (
            <select id={id} value={v.donorKind} onChange={(e) => set("donorKind")(e.target.value as DonorKind)}>
              {(Object.keys(donorKinds) as DonorKind[]).map((k) => <option key={k} value={k}>{donorKinds[k]}</option>)}
            </select>
          )}
        </Field>
        {v.donorKind !== "anonyme" ? (
          <>
            <Field label="Nom du donateur" hint="Tel qu'il figure sur le virement" error={errors.donorName} required>
              {(id, d) => <input id={id} value={v.donorName} onChange={(e) => set("donorName")(e.target.value)} aria-invalid={Boolean(errors.donorName)} aria-describedby={d} />}
            </Field>
            <Field label="Contact" hint="E-mail ou téléphone, si connu (facultatif)">
              {(id, d) => <input id={id} value={v.donorContact} onChange={(e) => set("donorContact")(e.target.value)} aria-describedby={d} />}
            </Field>
          </>
        ) : null}
      </div>
      <Field label="Libellé ou référence du virement" hint="Recopiez exactement ce qui apparaît sur le relevé. Le site demande aux donateurs le motif « DON HS + nom » (ex. « VIR DON HS AWA DIOP »)." error={errors.bankReference} required>
        {(id, d) => <input id={id} value={v.bankReference} onChange={(e) => set("bankReference")(e.target.value)} aria-invalid={Boolean(errors.bankReference)} aria-describedby={d} />}
      </Field>
      {v.bankReference.trim().length >= 2 && !/\bDON\b/i.test(v.bankReference) ? (
        <div className="notice notice-warn" role="status">
          <p className="mb-0">Ce libellé ne contient pas le mot « DON ». Ne l'enregistrez comme don que si le donateur l'a confirmé par écrit (e-mail, message), et joignez cette confirmation comme justificatif ou précisez-la dans la note. Sinon, il s'agit peut-être d'un paiement de vente.</p>
        </div>
      ) : null}
      <Field label="Affectation" hint="D'après le motif du virement. Sans motif précis : besoins prioritaires." error={errors.allocation}>
        {(id, d) => (
          <select id={id} value={v.allocation} onChange={(e) => set("allocation")(e.target.value)} aria-describedby={d}>
            {allocations.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        )}
      </Field>
      <Field label="Justificatif" hint="Avis de crédit, extrait de relevé ou capture de l'application bancaire. PDF, JPEG ou PNG, 4 Mo maximum. Jamais publié.">
        {(id, d) => (
          <div className="row-wrap" style={{ alignItems: "center" }}>
            <input id={id} type="file" accept="application/pdf,image/jpeg,image/png,image/webp" aria-describedby={d} disabled={uploading} onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f); e.target.value = ""; }} />
            {v.proofId ? (
              <>
                <a href={`/api/admin/dons/justificatifs/${v.proofId}`} target="_blank" rel="noopener">Voir le justificatif</a>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => set("proofId")(null)}>Retirer</button>
              </>
            ) : <span className="muted small">{uploading ? "Import en cours…" : "Aucun justificatif"}</span>}
          </div>
        )}
      </Field>
      <Field label="Note interne" hint="Facultatif. Non publiée.">
        {(id, d) => <textarea id={id} rows={3} value={v.note} onChange={(e) => set("note")(e.target.value)} aria-describedby={d} />}
      </Field>
      <div className="row-wrap">
        <button type="submit" className="btn" disabled={busy || uploading}>{busy ? "Enregistrement…" : donId ? "Enregistrer les corrections" : "Enregistrer le don"}</button>
      </div>
    </form>
  );
}

/** Boutons « Vérifier » et « Annuler » (administrateurs). */
export function DonActions({ donId, version, canVerify, canCancel }: { donId: string; version: number; canVerify: boolean; canCancel: boolean }) {
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function act(body: Record<string, unknown>) {
    setBusy(true);
    const r = await adminApi(`/api/admin/dons/${donId}`, "POST", { version, ...body });
    setBusy(false);
    if (r.ok) router.refresh();
    else setMsg(r.message);
  }
  return (
    <div className="stack">
      {msg ? <FormMessage tone="error">{msg}</FormMessage> : null}
      <div className="row-wrap">
        {canVerify ? (
          <button
            type="button"
            className="btn"
            disabled={busy}
            onClick={() => {
              if (window.confirm("Confirmez-vous avoir vu ce virement sur le relevé du compte de réception des dons, avec ce montant et cette date ? Le don ne pourra plus être modifié.")) void act({ action: "verifier" });
            }}
          >
            Vérifié sur le relevé
          </button>
        ) : null}
        {canCancel ? (
          <button
            type="button"
            className="btn btn-outline btn-danger"
            disabled={busy}
            onClick={() => {
              const reason = window.prompt("Motif de l'annulation (erreur de saisie, virement rejeté ou remboursé…). Le don restera visible dans le registre, barré.");
              if (reason && reason.trim().length >= 5) void act({ action: "annuler", reason });
              else if (reason !== null) setMsg("Indiquez un motif d'au moins 5 caractères.");
            }}
          >
            Annuler ce don
          </button>
        ) : null}
      </div>
    </div>
  );
}
