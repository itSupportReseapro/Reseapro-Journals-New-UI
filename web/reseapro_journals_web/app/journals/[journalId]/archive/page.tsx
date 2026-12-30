import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import ArchiveArticleList from "@/components/journal-detail/ArchiveArticleList";
import { fetchPublicArchive, isJournalApiConfigured } from "@/lib/journals/public-api";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

type ArchiveProps = {
  params: Promise<{ journalId: string }>;
  searchParams?: Promise<{ page?: string | string[] }>;
};

export async function generateMetadata({ params }: ArchiveProps): Promise<Metadata> {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  return { title: journal ? `Archive | ${journal.title}` : "Archive | Reseapro Journals" };
}

export default async function ArchivePage({ params, searchParams }: ArchiveProps) {
  const { journalId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  const rawPage = searchParams ? (await searchParams).page : undefined;
  const pageValue = Array.isArray(rawPage) ? rawPage[0] : rawPage;
  const requestedPage = Number.parseInt(pageValue ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = 20;
  const archive = isJournalApiConfigured()
    ? await fetchPublicArchive(journal.id, { limit, offset: (page - 1) * limit })
    : { data: [], pagination: { total: 0, limit, offset: 0 } };

  if (process.env.NODE_ENV !== "production") {
    console.log("[Archive API response]", {
      journalId: journal.id,
      page,
      archive,
    });
  }

  return <JournalContentPage
    journal={journal}
    title="Archive"
    activeId="archive"
    variant="archive"
    contentNode={<ArchiveArticleList articles={archive.data} journalId={journal.id} pagination={archive.pagination} />}
  />;
}
