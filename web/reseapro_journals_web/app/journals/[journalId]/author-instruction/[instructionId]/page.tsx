import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

function normalizeInstructionId(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function instructionRouteId(value: string) {
  return normalizeInstructionId(value.replace(/&/g, "and"));
}

export default async function AuthorInstructionPage({
  params,
}: {
  params: Promise<{ journalId: string; instructionId: string }>;
}) {
  const { journalId, instructionId } = await params;
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();

  const instructionBlocks = journal.authorInstructions ?? [];
  const selectedInstruction = instructionBlocks.find((block) =>
    (instructionRouteId(block.id) || instructionRouteId(block.title ?? "")) === instructionId,
  );
  if (!selectedInstruction?.content.trim()) notFound();

  const title = selectedInstruction.title || instructionId.replace(/-/g, " ");
  const isAuthorGuidelines = [instructionRouteId(selectedInstruction.id), instructionRouteId(title)]
    .some((value) => value.includes("author-guideline"));
  const formattingGuidelines = instructionBlocks.find((block) =>
    [instructionRouteId(block.id), instructionRouteId(block.title ?? "")]
      .some((value) => value.includes("formatting-guideline")) && block.content.trim().length > 0,
  );
  const formattingGuidelinesId = formattingGuidelines
    ? instructionRouteId(formattingGuidelines.id) || instructionRouteId(formattingGuidelines.title ?? "")
    : undefined;
  const sections = [{ title: "", content: selectedInstruction.content, isHtml: selectedInstruction.isHtml }];

  return (
    <JournalContentPage
      journal={journal}
      title={title}
      activeId="author-instruction"
      content=""
      sections={sections}
      underTitleText={isAuthorGuidelines && formattingGuidelinesId ? "View the Formatting Guidelines" : undefined}
      underTitleHref={isAuthorGuidelines && formattingGuidelinesId ? `/journals/${journal.id}/author-instruction/${formattingGuidelinesId}` : undefined}
    />
  );
}
