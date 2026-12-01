import { PartnerEditor } from "@/components/admin/PartnerForms";
import { requireUser } from "@/lib/auth/session";
import { isPublicPartner, partnerCategories } from "@/lib/partenaires/model";
import { listPartners } from "@/lib/partenaires/repo";

export const metadata = { title: "Partenaires" };

export default async function PartnersAdminPage() {
  await requireUser("partenaires.gerer");
  let partners: Awaited<ReturnType<typeof listPartners>> = [];
  let unavailable = false;
  try {
    partners = await listPartners();
  } catch {
    unavailable = true;
  }
  return (
    <div className="stack">
      <h1>Partenaires</h1>
      <p className="muted">
        Partenaires affichés sur la page publique « Partenaires ». N&apos;ajoutez une organisation qu&apos;avec son accord écrit :
        aucun faux partenaire. Les demandes de partenariat reçues par le site sont dans « Messages ».
      </p>
      {unavailable ? <p className="notice notice-error">La base de données n&apos;est pas configurée (voir le README).</p> : null}
      <h2>Ajouter un partenaire</h2>
      <PartnerEditor />
      <h2>Partenaires enregistrés ({partners.length})</h2>
      {partners.length === 0 ? <p>Aucun partenaire pour le moment.</p> : null}
      {partners.map((p) => (
        <details key={p.id} className="card">
          <summary>
            <strong>{p.name}</strong> · {partnerCategories[p.category]} · {isPublicPartner(p) ? <span className="badge">Affiché</span> : <span className="badge badge-sun">Masqué</span>}
          </summary>
          <div className="mt-2"><PartnerEditor partner={p} /></div>
        </details>
      ))}
    </div>
  );
}
