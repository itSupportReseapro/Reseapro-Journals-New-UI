import type { Journal } from "./types";

const referenceJournals = [
  {
    title: "Journal of Agriculture and Livestock Farming",
    coverTheme: "agriculture",
    keywords: ["agriculture", "livestock", "farming"],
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

/** Demo records used until JOURNALS_API_URL is configured. */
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
  };
});
