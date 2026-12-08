import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

const pages = {
  "author-guidelines": "Author Guidelines",
  "peer-review-process": "Peer Review Process",
  "formatting-guidelines": "Formatting Guidelines",
} as const;

function normalizeInstructionId(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function AuthorInstructionPage({
  params,
}: {
  params: Promise<{ journalId: string; instructionId: string }>;
}) {
  const { journalId, instructionId } = await params;
  const title = pages[instructionId as keyof typeof pages];
  if (!title) notFound();

  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  const isAuthorGuidelines = instructionId === "author-guidelines";
  const instructionBlocks = journal.authorInstructions ?? [];
  const contentSections = isAuthorGuidelines
    ? instructionBlocks.filter((block) => {
      const blockId = normalizeInstructionId(block.id);
      const blockTitle = normalizeInstructionId(block.title ?? "");
      return ![blockId, blockTitle].some((value) =>
        value.includes("peer-review") || value.includes("formatting-guideline"),
      );
    })
    : instructionBlocks.filter((block) => {
      const blockId = normalizeInstructionId(block.id);
      const blockTitle = normalizeInstructionId(block.title ?? "");
      return [blockId, blockTitle].some((value) =>
        value === instructionId ||
        value.includes(instructionId) ||
        (instructionId === "peer-review-process" && value.includes("peer-review")) ||
        (instructionId === "formatting-guidelines" && value.includes("formatting-guideline")),
      );
    });
  const sections = contentSections
    .filter((block) => block.content.trim().length > 0)
    .map((block) => ({
      title: isAuthorGuidelines ? block.title ?? "" : block.title || title,
      content: block.content,
      isHtml: block.isHtml,
    }));
  const hasFormattingGuidelines = instructionBlocks.some((block) =>
    [normalizeInstructionId(block.id), normalizeInstructionId(block.title ?? "")].some((value) =>
      value === "formatting-guidelines" || value.includes("formatting-guideline"),
    ) && block.content.trim().length > 0,
  );

  return (
    <JournalContentPage
      journal={journal}
      title={title}
      activeId="author-instruction"
      content=""
      sections={sections.length ? sections : undefined}
      underTitleText={isAuthorGuidelines && hasFormattingGuidelines ? "View the Formatting Guidelines" : undefined}
      underTitleHref={isAuthorGuidelines && hasFormattingGuidelines ? `/journals/${journal.id}/author-instruction/formatting-guidelines` : undefined}
    />
  );
}
