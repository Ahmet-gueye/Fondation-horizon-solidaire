"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { partnerCategories, type PartnerCategory, type PartnerInput } from "@/lib/partenaires/model";
import { FormMessage } from "./AdminForms";
import { adminApi } from "./api";

const empty: PartnerInput = { name: "", category: "financier", url: "", description: "", consent: false, visible: false };

/** Ajout ou modification d'un partenaire (accord écrit obligatoire pour l'afficher). */
export function PartnerEditor({ partner }: { partner?: PartnerInput & { id: string; version: number } }) {
  const router = useRouter();
  const uid = useId();
  const [v, setV] = useState<PartnerInput>(partner ? { name: partner.name, category: partner.category, url: partner.url, description: partner.description, consent: partner.consent, visible: partner.visible } : empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ tone: "error" | "success"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const set = <K extends keyof PartnerInput>(k: K, value: PartnerInput[K]) => setV((x) => ({ ...x, [k]: value }));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const r = partner
      ? await adminApi(`/api/admin/partenaires/${partner.id}`, "PUT", { ...v, version: partner.version })
      : await adminApi("/api/admin/partenaires", "POST", v);
    setBusy(false);
    if (r.ok) {
      setErrors({});
      setMsg({ tone: "success", text: partner ? "Partenaire mis à jour." : "Partenaire ajouté." });
      if (!partner) setV(empty);
      router.refresh();
    } else {
      setErrors(r.errors ?? {});
      setMsg({ tone: "error", text: r.message });
    }
  }

  async function remove() {
    if (!partner || !window.confirm(`Retirer « ${partner.name} » de la liste des partenaires ?`)) return;
    setBusy(true);
    const r = await adminApi(`/api/admin/partenaires/${partner.id}`, "DELETE");
    setBusy(false);
    if (r.ok) router.refresh();
    else setMsg({ tone: "error", text: r.message });
  }

  const err = (k: string) => (errors[k] ? <p className="field-error">{errors[k]}</p> : null);
  return (
    <form className="form card" onSubmit={save} noValidate>
      {msg ? <FormMessage tone={msg.tone}>{msg.text}</FormMessage> : null}
      <div className="form-row">
        <div className="field">
          <label htmlFor={`${uid}-name`}>Nom<span className="req" aria-hidden="true"> *</span></label>
          <input id={`${uid}-name`} value={v.name} maxLength={120} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(errors.name)} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-cat`}>Catégorie</label>
          <select id={`${uid}-cat`} value={v.category} onChange={(e) => set("category", e.target.value as PartnerCategory)}>
            {(Object.keys(partnerCategories) as PartnerCategory[]).map((k) => <option key={k} value={k}>{partnerCategories[k]}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${uid}-url`}>Site internet <span className="muted">(facultatif)</span></label>
        <input id={`${uid}-url`} type="url" value={v.url} maxLength={300} placeholder="https://" onChange={(e) => set("url", e.target.value)} aria-invalid={Boolean(errors.url)} />
        {err("url")}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-desc`}>Présentation courte <span className="muted">(facultatif)</span></label>
        <textarea id={`${uid}-desc`} rows={2} maxLength={400} value={v.description} onChange={(e) => set("description", e.target.value)} />
      </div>
      <label className="check">
        <input type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} />
        <span>Ce partenaire a donné son accord écrit pour apparaître sur le site.</span>
      </label>
      {err("consent")}
      <label className="check">
        <input type="checkbox" checked={v.visible} onChange={(e) => set("visible", e.target.checked)} />
        <span>Afficher sur la page publique « Partenaires ».</span>
      </label>
      <div className="row-wrap">
        <button type="submit" className="btn" disabled={busy}>{partner ? "Enregistrer" : "Ajouter le partenaire"}</button>
        {partner ? <button type="button" className="btn btn-outline btn-danger" disabled={busy} onClick={remove}>Retirer</button> : null}
      </div>
    </form>
  );
}

/** Traitement d'une intention de don : versement reçu (avec référence du registre) ou sans suite. */
export function PledgeActions({ id, version }: { id: string; version: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  async function act(status: "recu" | "sans_suite") {
    let donReference: string | null = null;
    if (status === "recu") {
      donReference = window.prompt("Référence du don dans le registre (ex. FHS-2026-0001). Enregistrez d'abord le virement dans « Dons reçus ». Laissez vide si pas encore enregistré.", "");
      if (donReference === null) return;
    } else if (!window.confirm("Classer cette intention de don sans suite ?")) return;
    setBusy(true);
    const r = await adminApi(`/api/admin/promesses/${id}`, "POST", { version, status, donReference });
    setBusy(false);
    if (r.ok) router.refresh();
    else setMsg(r.message);
  }
  return (
    <div className="stack" style={{ gap: 6 }}>
      {msg ? <FormMessage tone="error">{msg}</FormMessage> : null}
      <div className="row-wrap">
        <button type="button" className="btn btn-sm" disabled={busy} onClick={() => act("recu")}>Versement reçu</button>
        <button type="button" className="btn btn-sm btn-outline" disabled={busy} onClick={() => act("sans_suite")}>Sans suite</button>
      </div>
    </div>
  );
}
