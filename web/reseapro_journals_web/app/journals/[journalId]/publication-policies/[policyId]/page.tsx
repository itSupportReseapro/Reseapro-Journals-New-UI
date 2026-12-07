import { notFound } from "next/navigation";
import JournalContentPage from "@/components/journal-detail/JournalContentPage";
import { getJournalByIdentifier } from "@/lib/journals/journal-service";

const pages = {
  "conflict-of-interest": "Conflict of Interest",
  "human-animal-rights": "Human & Animal Rights",
  "informed-consent": "Informed Consent",
  "data-sharing-policy": "Data Sharing Policy",
  ethics: "Ethics",
  "generative-ai-policy": "Generative AI Policy",
  "terms-conditions": "Terms & Conditions",
} as const;

export default async function PublicationPolicyPage({ params }: { params: Promise<{ journalId: string; policyId: string }> }) {
  const { journalId, policyId } = await params;
  const title = pages[policyId as keyof typeof pages];
  if (!title) notFound();
  const journal = await getJournalByIdentifier(journalId);
  if (!journal) notFound();
  /*
    { title: "", content: "Conflict of interest arises when authors, reviewers, or editors have financial or non-financial interests that are not clearly disclosed and may influence their judgement or the research and publication process. Addressing such conflicts is required to maintain transparency and trust in the ethics of publishing." },
    { title: "Authors", content: "All authors are required to disclose any actual or potential conflicts of interest that could directly or indirectly affect the submitted work. This is a crucial aspect of research and publication ethics. A conflict of interest disclosure must be included in the article and cover letter. If there are no conflicts, authors should include the following statement in the cover letter:" },
    { title: "", content: "“No potential conflict of interest was reported by the authors.”" },
    { title: "Financial competing interests include:", content: "", normalTitle: true, items: ["Support or research grant", "Institutional conflicts of interest", "Personal funds", "Institutional funding", "Travel allowances related to research", "Article preparation funding", "Peer review activity funding", "Pending financial grants"] },
    { title: "Personal and institutional conflicts", content: "Personal conflicts arise when contributors expect or receive financial compensation that may influence the research. Institutional conflicts occur when an organisation or its representatives hold financial interests that may compromise the ethical decision-making process or the integrity of the study, including risks to human participants.", normalTitle: true },
    { title: "Non-financial interests include:", content: "", normalTitle: true, items: ["Patents", "Royalties", "License agreements"] },
    { title: "Reviewers", content: "Reviewers should inform the editorial team of any personal, professional, or financial relationship that may affect their impartiality. Reviewers must decline an assignment when a conflict could compromise the fairness or integrity of the peer-review process." },
    { title: "Editors", content: "Editors must avoid handling manuscripts where any personal, financial, or professional relationship with the author exists. This includes co-authorship within the past three years, current or past collaborations, family relations, or institutional affiliations." },
    { title: "Submission by an Editor or Editor-in-Chief", content: "Publication decisions on manuscripts submitted by an Editor or Editor-in-Chief will be taken by another Board member. The Editorial team will identify potential members who do not have any conflict of interest with the Editor or Editor-in-Chief. This ensures a fair and ethical review process by international standards for publishing ethics.", normalTitle: true },
  ];
  */
  const apiSections = journal.publicationPolicies?.[policyId]?.map((block) => ({ title: block.title || "", content: block.content, items: block.items, normalTitle: block.listType === "bullet", isHtml: block.isHtml }));
  const orderedLists = policyId === "human-animal-rights" || policyId === "data-sharing-policy" || Boolean(apiSections?.some((section) => section.items?.length && journal.publicationPolicies?.[policyId]?.find((block) => block.title === section.title)?.listType === "ordered"));
  return <JournalContentPage journal={journal} title={title} activeId="publication-policies" content="Policy information is not available for this journal yet." orderedLists={orderedLists} sections={apiSections} />;
}
