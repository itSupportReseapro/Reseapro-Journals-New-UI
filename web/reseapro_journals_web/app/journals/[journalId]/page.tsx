import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalDetailPage from "@/components/journal-detail/JournalDetailPage";
import { getJournalBySlug } from "@/lib/journals/journal-service";
import type { Journal } from "@/lib/journals/types";

type JournalRouteProps = {
  params: Promise<{ journalId: string }>;
};

export async function generateMetadata({ params }: JournalRouteProps): Promise<Metadata> {
  const { journalId } = await params;
  try {
    const journal = await getJournalBySlug(journalId);
    return {
      title: journal?.seoTitle || (journal ? `${journal.title} | Reseapro Journals` : "Journal | Reseapro Journals"),
      description: journal?.seoDescription || journal?.about?.[0]?.content.replace(/<[^>]+>/g, "") || "Journal information from Reseapro Journals.",
    };
  } catch {
    return { title: "Journal | Reseapro Journals" };
  }
}

export default async function JournalRoute({ params }: JournalRouteProps) {
  const { journalId } = await params;
  let journal: Journal | null;

  try {
    journal = await getJournalBySlug(journalId);
  } catch {
    notFound();
  }

  if (!journal) notFound();
  return <JournalDetailPage journal={journal} />;
}
