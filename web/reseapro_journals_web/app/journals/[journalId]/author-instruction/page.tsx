import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type AuthorInstructionsProps = { params: Promise<{ journalId: string }> };

export async function generateMetadata({ params }: AuthorInstructionsProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Author Instructions | ${journal.title}` : "Author Instructions | Reseapro Journals" };
}

export default async function AuthorInstructionsPage({ params }: AuthorInstructionsProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  return (
    <JournalContentPage
      journal={journal}
      title="Author Instructions"
      activeId="author-instruction"
      emptyState={{
        title: "Author Instructions are not available yet.",
        description: "This journal hasn’t added its author instructions yet. Explore the journal home for more information.",
        buttonLabel: "Go to journal",
      }}
    />
  );
}
