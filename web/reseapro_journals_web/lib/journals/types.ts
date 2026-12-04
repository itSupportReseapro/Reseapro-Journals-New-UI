export type JournalCoverTheme =
  | "agriculture"
  | "robotics"
  | "biochemistry"
  | "bioinformatics"
  | "general";

export type JournalMetricIcon =
  | "calendar"
  | "format"
  | "subject"
  | "language"
  | "decision"
  | "review"
  | "final-decision"
  | "publication";

export type JournalNavigationItem = {
  id: string;
  label: string;
  href?: string;
  hasDropdown?: boolean;
};

export type JournalIndexingDatabase = {
  id: string;
  name: string;
  logoImage?: string;
  href?: string;
};

export type JournalMetric = {
  id: string;
  label: string;
  value: string;
  description?: string;
  icon: JournalMetricIcon;
};

export type JournalContentBlock = {
  id: string;
  title?: string;
  content: string;
  isHtml: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type LatestJournalArticle = {
  id: string;
  category: string;
  title: string;
  authors: string;
  publishedAt?: string;
  pages?: string;
  openAccess: boolean;
  href?: string;
};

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
  issn?: string;
  seoTitle?: string;
  seoDescription?: string;
  about?: JournalContentBlock[];
  aimAndScope?: JournalContentBlock[];
  authorInformationText?: string;
  navigation?: JournalNavigationItem[];
  indexingDatabases?: JournalIndexingDatabase[];
  metrics?: JournalMetric[];
  latestArticles?: LatestJournalArticle[];
};

export type JournalSummary = Pick<Journal, "id" | "title" | "coverTheme" | "access" | "keywords"> & {
  coverImage?: string;
  subject?: string;
  volume?: string;
  issue?: string;
};

export type JournalPage<T> = {
  data: T[];
  pagination: { total: number; limit: number; offset: number };
  source: "api" | "sample";
};

