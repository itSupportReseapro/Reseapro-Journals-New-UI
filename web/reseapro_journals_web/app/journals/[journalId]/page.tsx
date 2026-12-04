import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalDetailPage from "@/components/journal-detail/JournalDetailPage";
import JournalUnavailable from "@/components/journal-detail/JournalUnavailable";
import { getJournalBySlug } from "@/lib/journals/journal-service";
import { JournalApiError } from "@/lib/journals/public-api";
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
  } catch (error) {
    if (error instanceof JournalApiError && error.status === 404 && error.code === "NOT_FOUND") notFound();
    const retryAfter = error instanceof JournalApiError && error.status === 429 ? error.retryAfter : undefined;
    return <JournalUnavailable retryAfter={retryAfter} />;
  }

  if (!journal) notFound();
  return <JournalDetailPage journal={journal} />;
}
