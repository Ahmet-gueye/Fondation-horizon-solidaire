"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { makeT, type Locale } from "@/i18n";
import { MIN_AMOUNT, parseAmount, pledgeMethods, pledgeMethodsEn, type PledgeMethod } from "@/lib/promesses/model";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";

type Option = { value: string; label: string; group: "general" | "campagne" | "domaine" };
type MethodInfo = { key: PledgeMethod; available: boolean; number: string | null; accountName: string | null };
type BankRow = { label: string; value: string; copy: boolean };
type Errors = Record<string, string>;

/**
 * Formulaire « Faire un don ». Il n'encaisse RIEN et ne simule aucun paiement : il enregistre une intention
 * de don, puis affiche les coordonnées et le motif à utiliser pour faire soi-même le virement ou l'envoi.
 */
export function DonationForm({
  locale,
  amounts,
  options,
  initialAllocation,
  methods,
  bank,
  beneficiary,
}: {
  locale: Locale;
  amounts: number[];
  options: Option[];
  initialAllocation: string;
  methods: MethodInfo[];
  bank: BankRow[];
  beneficiary: string;
}) {
  const t = makeT(locale);
  const en = locale === "en";
  const uid = useId();
  const fmt = (n: number) => new Intl.NumberFormat(en ? "en-GB" : "fr-FR").format(n);
  const [preset, setPreset] = useState<number | "libre">(amounts[2] ?? amounts[0]);
  const [free, setFree] = useState("");
  const [allocation, setAllocation] = useState(initialAllocation);
  const [method, setMethod] = useState<PledgeMethod>("virement");
  const [v, setV] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [result, setResult] = useState<{ reference: string; motif: string; amount: number; method: PledgeMethod; allocationLabel: string } | null>(null);
  const startedAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const amount = preset === "libre" ? parseAmount(free) : preset;
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((x) => ({ ...x, [k]: e.target.value }));
  const methodLabel = (m: PledgeMethod) => (en ? pledgeMethodsEn[m] : pledgeMethods[m]);

  function validate(): Errors {
    const e: Errors = {};
    if (amount === null || amount < MIN_AMOUNT) e.amount = t(`Indiquez un montant d'au moins ${fmt(MIN_AMOUNT)} FCFA.`, `Please enter an amount of at least ${fmt(MIN_AMOUNT)} FCFA.`);
    if (!v.firstName.trim()) e.firstName = t("Indiquez votre prénom.", "Please enter your first name.");
    if (!v.lastName.trim()) e.lastName = t("Indiquez votre nom.", "Please enter your last name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = t("Indiquez une adresse e-mail valide.", "Please enter a valid email address.");
    if (!/^\+?[0-9 ().-]{7,20}$/.test(v.phone.trim())) e.phone = t("Indiquez un numéro de téléphone valide.", "Please enter a valid phone number.");
    if (!consent) e.consent = t("Merci d'accepter l'utilisation de vos données pour le suivi de votre don.", "Please agree to the use of your data to follow up your donation.");
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (state === "sending") return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`${uid}-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setState("sending");
    setServerMessage(null);
    try {
      const res = await fetch("/api/dons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, method, allocation, ...v, consent, website, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; reference?: string; motif?: string; message?: string; errors?: Errors } | null;
      if (res.ok && data?.ok && data.reference && data.motif) {
        setResult({ reference: data.reference, motif: data.motif, amount: amount!, method, allocationLabel: options.find((o) => o.value === allocation)?.label ?? "" });
        setState("done");
      } else {
        if (data?.errors && !en) setErrors(data.errors);
        setState("error");
        setServerMessage(en ? (res.status === 429 ? "Too many attempts. Please try again later." : "Your donation intention could not be recorded. Please check the form and try again.") : (data?.message ?? "L'enregistrement a échoué. Merci de réessayer."));
      }
    } catch {
      setState("error");
      setServerMessage(t("Connexion impossible. Vérifiez votre connexion Internet puis réessayez.", "Could not connect. Check your Internet connection and try again."));
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const err = (k: string) => (errors[k] ? <p className="field-error" id={`${uid}-${k}-err`}>{errors[k]}</p> : null);
  const desc = (k: string) => (errors[k] ? `${uid}-${k}-err` : undefined);

  if (state === "done" && result) {
    const m = methods.find((x) => x.key === result.method);
    return (
      <div className="card stack" ref={statusRef} tabIndex={-1} role="status">
        <div className="notice notice-success">
          <Icon name="check" />
          <div>
            <p><strong>{t("Merci ! Votre intention de don est enregistrée.", "Thank you! Your donation intention has been recorded.")}</strong></p>
            <p className="mb-0">
              {t(
                "Aucun paiement n'a été effectué sur ce site. Pour finaliser votre don, faites maintenant le versement ci-dessous en indiquant le motif. Votre don sera confirmé dès qu'il apparaîtra sur notre compte.",
                "No payment has been made on this website. To complete your donation, make the payment below now, using the reference given. Your donation will be confirmed as soon as it reaches our account.",
              )}
            </p>
          </div>
        </div>
        <dl className="info-list">
          <div><dt>{t("Référence", "Reference")}</dt><dd><strong>{result.reference}</strong></dd></div>
          <div><dt>{t("Montant", "Amount")}</dt><dd>{fmt(result.amount)} FCFA</dd></div>
          {result.allocationLabel ? <div><dt>{t("Affectation", "Allocated to")}</dt><dd>{result.allocationLabel}</dd></div> : null}
          <div><dt>{t("Bénéficiaire", "Beneficiary")}</dt><dd>{beneficiary}</dd></div>
          <div><dt>{t("Moyen", "Method")}</dt><dd>{methodLabel(result.method)}</dd></div>
          {result.method === "virement"
            ? bank.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                    <span style={{ fontFamily: r.copy ? "ui-monospace, monospace" : undefined, fontWeight: r.copy ? 700 : undefined, overflowWrap: "anywhere" }}>{r.value}</span>
                    {r.copy ? <CopyButton value={r.value.replace(/\s/g, "")} label={t("Copier", "Copy")} copiedLabel={t("Copié", "Copied")} /> : null}
                  </dd>
                </div>
              ))
            : m?.number ? (
                <div>
                  <dt>{t("Numéro", "Number")} {methodLabel(result.method)}</dt>
                  <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700 }}>{m.number}{m.accountName ? ` (${m.accountName})` : ""}</span>
                    <CopyButton value={m.number.replace(/\s/g, "")} label={t("Copier", "Copy")} copiedLabel={t("Copié", "Copied")} />
                  </dd>
                </div>
              ) : null}
          <div>
            <dt>{t("Motif à indiquer", "Reference to give")}</dt>
            <dd className="row-wrap" style={{ justifyContent: "space-between" }}>
              <span style={{ fontFamily: "ui-monospace, monospace", fontWeight: 700 }}>{result.motif}</span>
              <CopyButton value={result.motif} label={t("Copier", "Copy")} copiedLabel={t("Copié", "Copied")} />
            </dd>
          </div>
        </dl>
        <p className="small muted mb-0">
          {t(
            "Ce don ne donne droit à aucun reçu fiscal. Sur demande, une attestation de réception vous sera remise une fois le versement constaté.",
            "This donation does not entitle you to a tax receipt. On request, a confirmation of receipt will be provided once the payment has been received.",
          )}
        </p>
      </div>
    );
  }

  return (
    <form className="form card" onSubmit={onSubmit} noValidate aria-label={t("Formulaire de don", "Donation form")}>
      <div ref={statusRef} tabIndex={-1}>
        {state === "error" && serverMessage ? (
          <div className="notice notice-error" role="alert"><Icon name="alert" /><p className="mb-0">{serverMessage}</p></div>
        ) : null}
      </div>

      <fieldset className="field">
        <legend>{t("Montant de votre don (FCFA)", "Your donation (FCFA)")} <span className="req" aria-hidden="true">*</span></legend>
        <div className="amounts mt-2">
          {amounts.map((a) => (
            <label key={a} className="amount-option">
              <input type="radio" name={`${uid}-amount`} checked={preset === a} onChange={() => setPreset(a)} />
              <span>{fmt(a)}</span>
            </label>
          ))}
          <label className="amount-option">
            <input type="radio" name={`${uid}-amount`} checked={preset === "libre"} onChange={() => { setPreset("libre"); requestAnimationFrame(() => document.getElementById(`${uid}-amount`)?.focus()); }} />
            <span>{t("Montant libre", "Other amount")}</span>
          </label>
        </div>
        {preset === "libre" ? (
          <div className="mt-2">
            <label htmlFor={`${uid}-amount`} className="visually-hidden">{t("Montant libre en FCFA", "Other amount in FCFA")}</label>
            <input id={`${uid}-amount`} inputMode="numeric" autoComplete="off" placeholder={t("Ex. 15 000", "e.g. 15,000")} value={free} onChange={(e) => setFree(e.target.value)} aria-invalid={Boolean(errors.amount)} aria-describedby={desc("amount")} />
          </div>
        ) : null}
        {err("amount")}
      </fieldset>

      <div className="field">
        <label htmlFor={`${uid}-allocation`}>{t("Campagne ou domaine à soutenir", "Campaign or area to support")}</label>
        <select id={`${uid}-allocation`} value={allocation} onChange={(e) => setAllocation(e.target.value)} aria-invalid={Boolean(errors.allocation)} aria-describedby={desc("allocation")}>
          {options.filter((o) => o.group === "general").map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          {options.some((o) => o.group === "campagne") ? (
            <optgroup label={t("Campagnes en cours", "Current campaigns")}>
              {options.filter((o) => o.group === "campagne").map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </optgroup>
          ) : null}
          <optgroup label={t("Domaines d'intervention", "Areas of action")}>
            {options.filter((o) => o.group === "domaine").map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </optgroup>
        </select>
        {err("allocation")}
      </div>

      <fieldset className="field">
        <legend>{t("Moyen de paiement", "Payment method")} <span className="req" aria-hidden="true">*</span></legend>
        <div className="amounts mt-2">
          {methods.map((m) => (
            <label key={m.key} className="amount-option">
              <input type="radio" name={`${uid}-method`} value={m.key} checked={method === m.key} disabled={!m.available} onChange={() => setMethod(m.key)} />
              <span style={{ flexDirection: "column", fontFamily: "var(--font-body)", fontSize: "1rem" }}>
                {methodLabel(m.key)}
                {!m.available ? <small style={{ fontWeight: 400 }}>{t("Bientôt disponible", "Coming soon")}</small> : null}
              </span>
            </label>
          ))}
        </div>
        {err("method")}
      </fieldset>

      <div className="form-row">
        <div className="field">
          <label htmlFor={`${uid}-firstName`}>{t("Prénom", "First name")} <span className="req" aria-hidden="true">*</span></label>
          <input id={`${uid}-firstName`} autoComplete="given-name" value={v.firstName} onChange={set("firstName")} aria-invalid={Boolean(errors.firstName)} aria-describedby={desc("firstName")} />
          {err("firstName")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-lastName`}>{t("Nom", "Last name")} <span className="req" aria-hidden="true">*</span></label>
          <input id={`${uid}-lastName`} autoComplete="family-name" value={v.lastName} onChange={set("lastName")} aria-invalid={Boolean(errors.lastName)} aria-describedby={desc("lastName")} />
          {err("lastName")}
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor={`${uid}-email`}>{t("Adresse e-mail", "Email address")} <span className="req" aria-hidden="true">*</span></label>
          <input id={`${uid}-email`} type="email" autoComplete="email" value={v.email} onChange={set("email")} aria-invalid={Boolean(errors.email)} aria-describedby={desc("email")} />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-phone`}>{t("Téléphone", "Phone")} <span className="req" aria-hidden="true">*</span></label>
          <input id={`${uid}-phone`} type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} aria-invalid={Boolean(errors.phone)} aria-describedby={desc("phone")} />
          {err("phone")}
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${uid}-message`}>{t("Message", "Message")} <span className="muted">{t("(facultatif)", "(optional)")}</span></label>
        <textarea id={`${uid}-message`} rows={3} value={v.message} onChange={set("message")} />
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>{t("Ne pas remplir ce champ", "Leave this field empty")}</label>
        <input id={`${uid}-website`} type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="field">
        <label className="check">
          <input id={`${uid}-consent`} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={desc("consent")} />
          <span>{t("J'accepte que mes données soient utilisées pour le suivi de mon don, conformément à la", "I agree that my data may be used to follow up my donation, in line with the")} <Link href="/confidentialite">{t("politique de confidentialité", "privacy policy")}</Link>. <span className="req" aria-hidden="true">*</span></span>
        </label>
        {err("consent")}
      </div>

      <p className="small muted">
        {t(
          `Bénéficiaire : ${beneficiary}. Le site n'effectue aucun paiement : après validation, il vous indique les coordonnées et le motif pour faire vous-même le versement.`,
          `Beneficiary: ${beneficiary}. This website takes no payment: once you submit, it shows you the details and reference to make the payment yourself.`,
        )}
      </p>

      <button type="submit" className="btn btn-sun" disabled={state === "sending"} aria-busy={state === "sending"}>
        {state === "sending" ? (<><span className="spinner" aria-hidden="true" />{t("Enregistrement…", "Saving…")}</>) : (<><Icon name="heart" />{amount ? t(`Continuer avec ${fmt(amount)} FCFA`, `Continue with ${fmt(amount)} FCFA`) : t("Continuer", "Continue")}</>)}
      </button>
      <p className="hint mb-0"><span className="req" aria-hidden="true">*</span> {t("Champs obligatoires.", "Required fields.")}</p>
    </form>
  );
}
