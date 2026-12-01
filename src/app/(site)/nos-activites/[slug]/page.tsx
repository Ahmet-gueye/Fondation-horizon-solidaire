import { DomainPage, domainMetadata } from "@/components/DomainPage";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return domainMetadata((await params).slug, "metier");
}

export default async function ActivityPage({ params }: { params: Promise<{ slug: string }> }) {
  return <DomainPage slug={(await params).slug} kind="metier" />;
}
