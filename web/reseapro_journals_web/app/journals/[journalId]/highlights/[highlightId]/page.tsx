import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalHighlightPage from "@/components/journal-detail/JournalHighlightPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type HighlightRouteProps = { params: Promise<{ journalId: string; highlightId: string }> };

export async function generateMetadata({ params }: HighlightRouteProps): Promise<Metadata> {
  const { journalId, highlightId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  const highlight = journal?.highlightPages?.find((entry) => entry.id === highlightId);
  return { title: highlight && journal ? `${highlight.title} | ${journal.title}` : "Journal Highlight | Reseapro Journals" };
}

export default async function HighlightRoute({ params }: HighlightRouteProps) {
  const { journalId, highlightId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();
  const highlight = journal.highlightPages?.find((entry) => entry.id === highlightId);
  if (!highlight) notFound();
  return <JournalHighlightPage journal={journal} highlight={highlight} />;
}
