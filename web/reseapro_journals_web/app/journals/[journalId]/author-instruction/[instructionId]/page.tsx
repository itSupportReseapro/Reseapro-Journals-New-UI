import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

const pages = {
  "author-guidelines": "Author Guidelines",
  "peer-review-process": "Peer Review Process",
  "formatting-guidelines": "Formatting Guidelines",
} as const;

const authorGuidelinesIntro = "Publish with confidence. At Reseapro Journals, we provide a streamlined, ethical, and globally visible publishing experience. This page outlines comprehensive author guidelines for open-access journals, ensuring clarity in manuscript submission, publication ethics, peer review, article processing charges (APCs), and post-submission communication. Whether you are submitting a full-length research article, a review, or a case study, these guidelines will help you navigate the publishing process with ease.";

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

  const instruction = journal.authorInstructions?.find((block) =>
    (normalizeInstructionId(block.id) === instructionId ||
      normalizeInstructionId(block.title ?? "") === instructionId) &&
    block.content.trim().length > 0,
  );
  const isAuthorGuidelines = instructionId === "author-guidelines";
  const sections = instruction
    ? [{ title: isAuthorGuidelines ? "" : instruction.title || title, content: instruction.content, isHtml: instruction.isHtml }]
    : undefined;

  return (
    <JournalContentPage
      journal={journal}
      title={title}
      activeId="author-instruction"
      content={isAuthorGuidelines ? authorGuidelinesIntro : `${title} content is not available for this journal yet.`}
      sections={sections}
      underTitleText={isAuthorGuidelines ? "View the Formatting Guidelines" : undefined}
      underTitleHref={isAuthorGuidelines ? `/journals/${journal.id}/author-instruction/formatting-guidelines` : undefined}
      contentHeading={isAuthorGuidelines ? "Author Guidelines for Open Access Journals at Reseapro" : undefined}
    />
  );
}
