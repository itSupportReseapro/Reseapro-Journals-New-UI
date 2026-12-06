import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalEditorialPanelPage from "@/components/journal-detail/JournalEditorialPanelPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type EditorialRouteProps = { params: Promise<{ journalId: string }> };

export async function generateMetadata({ params }: EditorialRouteProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Editorial Panel | ${journal.title}` : "Editorial Panel | Reseapro Journals" };
}

export default async function EditorialPanelRoute({ params }: EditorialRouteProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();
  return <JournalEditorialPanelPage journal={journal} />;
}
