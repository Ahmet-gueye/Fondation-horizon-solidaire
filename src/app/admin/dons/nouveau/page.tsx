import Link from "next/link";
import { DonEditor } from "@/components/admin/DonForms";
import { requireUser } from "@/lib/auth/session";
import { allocationOptions } from "@/lib/dons/repo";

export const metadata = { title: "Enregistrer un virement reçu" };

export default async function NewDonPage() {
  await requireUser("dons.enregistrer");
  return (
    <div className="stack" style={{ maxWidth: 860 }}>
      <p><Link href="/admin/dons">← Dons reçus</Link></p>
      <h1>Enregistrer un virement reçu</h1>
      <p className="muted">
        À remplir à partir du relevé bancaire ou de l&apos;avis de crédit, pour chaque virement arrivé sur le compte. Un numéro de
        don est attribué automatiquement. Un administrateur confirmera ensuite le don après l&apos;avoir vu sur le relevé.
      </p>
      <DonEditor allocations={await allocationOptions()} today={new Date().toISOString().slice(0, 10)} />
    </div>
  );
}
