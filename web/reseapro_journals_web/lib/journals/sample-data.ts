import type { Journal } from "./types";

const referenceJournals = [
  {
    title: "Journal of Agriculture and Livestock Farming",
    coverTheme: "agriculture",
    keywords: ["agriculture", "livestock", "farming"],
    issn: "123456",
    about: [
      "Journal of Agriculture and Livestock Farming is a quarterly, open-access, peer-reviewed journal dedicated to the dissemination of high-quality research that advances both theoretical understanding and practical applications in the fields of agriculture, animal science, and sustainable farming systems. The journal serves as a platform for researchers, practitioners, and policymakers to share innovations and findings that contribute to global food security, livestock health, and sustainable agricultural development. The Journal operates under a rigorous double-blind peer review process, assigns Digital Object Identifiers (DOIs) to all published manuscripts, and is indexed in Google Scholar, ensuring enhanced academic credibility and global visibility.",
      "The Journal's editorial board comprises eminent scholars, established thought leaders, and seasoned professionals from internationally recognized academic and industry institutions. Each submission is reviewed by domain experts who provide constructive, confidential, and objective evaluations, maintaining the highest standards of scholarly integrity and research quality.",
      "We accept a diverse range of scholarly contributions, including Original Research Articles, Review Articles, Short Communications, Mini Reviews, Policy and Practice Articles, Editorial, Letter of Editor, Method Article, Data Articles and Perspective.",
    ],
    authorInformationText: "Tell us about yourself so our editorial team can contact you regarding your submission.",
    indexingDatabases: [
      { id: "google-scholar", name: "Google Scholar" },
      { id: "crossref", name: "Crossref" },
      { id: "scilit", name: "Scilit" },
    ],
    metrics: [
      { id: "frequency", label: "Publication Frequency", value: "Quarterly", icon: "calendar" },
      { id: "format", label: "Format", value: "Online", icon: "format" },
      { id: "subject", label: "Subject", value: "Life Science", icon: "subject" },
      { id: "language", label: "Language of Publication", value: "English", icon: "language" },
      { id: "first-decision", label: "Time to make first decision", value: "2 Days", icon: "decision" },
      { id: "review-time", label: "Review time", value: "21 Days", icon: "review" },
      { id: "final-decision", label: "Submission to final decision", value: "26 Days", icon: "final-decision" },
      { id: "publication-time", label: "Acceptance to publication", value: "5 Days", icon: "publication" },
    ],
    latestArticles: Array.from({ length: 6 }, (_, index) => ({
      id: `sample-article-${index + 1}`,
      category: "Research Article",
      title: "How cover crops shape soil health in rainfed farming systems",
      authors: "Maya Rao, Daniel Kim, and Leila Hassan",
      publishedAt: "2026-12-04",
      pages: "153 - 165",
      openAccess: true,
    })),
  },
  {
    title: "Journal of Artificial Intelligence and Robotics",
    coverTheme: "robotics",
    keywords: ["artificial intelligence", "robotics", "technology"],
  },
  {
    title: "Journal of Biochemical Sciences",
    coverTheme: "biochemistry",
    keywords: ["biochemistry", "life science", "biology"],
  },
  {
    title: "Archives of Bioinformatics and Computational Biology",
    coverTheme: "bioinformatics",
    keywords: ["bioinformatics", "computational biology", "biology"],
  },
] as const;

/** Demo records used until the public Journal Service origin and website key are configured. */
export const sampleJournals: Journal[] = Array.from({ length: 24 }, (_, index) => {
  const source = referenceJournals[index % referenceJournals.length];

  return {
    id: `sample-${index + 1}`,
    title: source.title,
    coverTheme: source.coverTheme,
    subject: "Life Science",
    access: "Open Access",
    volume: "3",
    issue: "1",
    keywords: [...source.keywords],
    ...(source.coverTheme === "agriculture"
      ? {
          issn: referenceJournals[0].issn,
          about: referenceJournals[0].about.map((content, index) => ({
            id: `about-${index + 1}`,
            content,
            isHtml: false,
          })),
          authorInformationText: referenceJournals[0].authorInformationText,
          indexingDatabases: [...referenceJournals[0].indexingDatabases],
          metrics: [...referenceJournals[0].metrics],
          latestArticles: [...referenceJournals[0].latestArticles],
        }
      : {}),
  };
});
