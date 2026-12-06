import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalAimScopePage from "@/components/journal-detail/JournalAimScopePage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type AimScopeRouteProps = { params: Promise<{ journalId: string }> };

export async function generateMetadata({ params }: AimScopeRouteProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Aim & Scope | ${journal.title}` : "Aim & Scope | Reseapro Journals" };
}

export default async function AimScopeRoute({ params }: AimScopeRouteProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();
  return <JournalAimScopePage journal={journal} />;
}
