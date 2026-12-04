export type JournalCoverTheme =
  | "agriculture"
  | "robotics"
  | "biochemistry"
  | "bioinformatics";

/** Public fields consumed by the journal listing and journal cards. */
export type Journal = {
  id: string;
  title: string;
  coverTheme: JournalCoverTheme;
  coverImage?: string;
  subject: string;
  access: string;
  volume: string;
  issue: string;
  keywords: string[];
};
