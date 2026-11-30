const nf = new Intl.NumberFormat("fr-FR");
const df = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });
const dtf = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Dakar" });

export const money = (amount: number, currency: string) => `${nf.format(amount)} ${currency === "XOF" ? "FCFA" : currency}`;
export const fcfa = (amount: number) => `${nf.format(amount)} FCFA`;
export const day = (iso: string) => df.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));
export const stamp = (iso: string) => dtf.format(new Date(iso));
export const monthLabel = (ym: string) => new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${ym}-01T00:00:00Z`));
