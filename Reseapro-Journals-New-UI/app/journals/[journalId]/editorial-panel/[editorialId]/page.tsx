import { notFound } from "next/navigation";
import EditorialInChiefPage from "@/components/journal-detail/EditorialInChiefPage";
import EditorialBoardPage from "@/components/journal-detail/EditorialBoardPage";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

const pages = {
  "editorial-in-chief": { title: "Editorial in Chief", activeId: "editorial-panel" },
  "editorial-board": { title: "Editorial Board", activeId: "editorial-panel" },
} as const;

export default async function EditorialPage({ params }: { params: Promise<{ journalId: string; editorialId: string }> }) {
  const { journalId, editorialId } = await params;
  const page = pages[editorialId as keyof typeof pages];
  if (!page) notFound();
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();
  if (editorialId === "editorial-in-chief") return <EditorialInChiefPage journal={journal} />;
  if (editorialId === "editorial-board") return <EditorialBoardPage journal={journal} />;
  return <JournalContentPage journal={journal} title={page.title} activeId={page.activeId} />;
}
