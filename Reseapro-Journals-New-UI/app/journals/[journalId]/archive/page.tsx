import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type ArchiveProps = { params: Promise<{ journalId: string }> };

export async function generateMetadata({ params }: ArchiveProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Archive | ${journal.title}` : "Archive | Reseapro Journals" };
}

export default async function ArchivePage({ params }: ArchiveProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  return <JournalContentPage journal={journal} title="Archive" activeId="archive" content="Archived issues will be available here." />;
}
