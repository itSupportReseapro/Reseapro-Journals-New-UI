import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type HighlightsProps = { params: Promise<{ journalId: string }> };

export async function generateMetadata({ params }: HighlightsProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Journal Highlights | ${journal.title}` : "Journal Highlights | Reseapro Journals" };
}

export default async function JournalHighlightsPage({ params }: HighlightsProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  return (
    <JournalContentPage
      journal={journal}
      title="Journal Highlights"
      activeId="journal-highlights"
      contentNode={journal.highlightPages?.length ? (
        <ul>
          {journal.highlightPages.map((highlight) => (
            <li key={highlight.id}>
              <Link href={`/journals/${encodeURIComponent(journal.id)}/highlights/${encodeURIComponent(highlight.id)}`}>
                {highlight.title}
              </Link>
              {highlight.description ? <p>{highlight.description}</p> : null}
            </li>
          ))}
        </ul>
      ) : undefined}
      emptyState={{
        title: "Journal Highlights are not available yet.",
        description: "This journal hasn’t added any highlights yet. Explore the journal home for more information.",
        buttonLabel: "Go to journal",
      }}
    />
  );
}
