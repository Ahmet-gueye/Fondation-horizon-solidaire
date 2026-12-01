import { DomainPage, domainMetadata } from "@/components/DomainPage";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return domainMetadata((await params).slug, "solidaire");
}

export default async function SolidarityDomainPage({ params }: { params: Promise<{ slug: string }> }) {
  return <DomainPage slug={(await params).slug} kind="solidaire" />;
}
