import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type PublicationPoliciesProps = { params: Promise<{ journalId: string }> };

export async function generateMetadata({ params }: PublicationPoliciesProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Publication Policies | ${journal.title}` : "Publication Policies | Reseapro Journals" };
}

export default async function PublicationPoliciesPage({ params }: PublicationPoliciesProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  return (
    <JournalContentPage
      journal={journal}
      title="Publication Policies"
      activeId="publication-policies"
      emptyState={{
        title: "Publication Policies are not available yet.",
        description: "This journal hasn’t added its publication policies yet. Explore the journal home for more information.",
        buttonLabel: "Go to journal",
      }}
    />
  );
}
