export type JournalCoverTheme =
  | "agriculture"
  | "robotics"
  | "biochemistry"
  | "bioinformatics"
  | "general";

export type JournalMetricIcon =
  | "calendar"
  | "publication-frequency"
  | "format"
  | "subject"
  | "language"
  | "decision"
  | "review"
  | "final-decision"
  | "publication"
  | "first-decision"
  | "review-time"
  | "submission-to-final"
  | "acceptance-to-publication";

export type JournalNavigationItem = {
  id: string;
  label: string;
  href?: string;
  hasDropdown?: boolean;
  children?: Array<{ id: string; label: string; href?: string }>;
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
  value?: string;
  description?: string;
  icon: JournalMetricIcon;
};

export type JournalHighlightPage = {
  id: string;
  title: string;
  description?: string;
  sortOrder: number;
};

export type JournalContentBlock = {
  id: string;
  title?: string;
  content: string;
  isHtml: boolean;
  seoTitle?: string;
  seoDescription?: string;
  items?: string[];
  listType?: "bullet" | "ordered";
};

export type EditorialProfile = {
  id: string;
  name: string;
  designation: string;
  email?: string;
  biography?: string;
  image?: string;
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

export type JournalTimelineMetric = {
  id: string;
  label: string;
  days: number | string;
};

/** Public fields consumed by the journal listing and journal cards. */
export type Journal = {
  id: string;
  title: string;
  coverTheme: JournalCoverTheme;
  coverImage?: string;
  logoImage?: string;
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
  authorInstructions?: JournalContentBlock[];
  authorInformationText?: string;
  navigation?: JournalNavigationItem[];
  indexingDatabases?: JournalIndexingDatabase[];
  metrics?: JournalMetric[];
  highlightPages?: JournalHighlightPage[];
  latestArticles?: LatestJournalArticle[];
  publicationTimeline?: JournalTimelineMetric[];
  publicationFrequency?: string;
  status?: string;
  editorialInChief?: EditorialProfile[];
  editorialBoard?: EditorialProfile[];
  editorialPanel?: JournalContentBlock[];
  publicationPolicies?: Record<string, JournalContentBlock[]>;
};

export type JournalSummary = Pick<Journal, "id" | "title" | "coverTheme" | "access" | "keywords"> & {
  coverImage?: string;
  logoImage?: string;
  subject?: string;
  volume?: string;
  issue?: string;
  publicationFrequency?: string;
  status?: string;
};

export type JournalPage<T> = {
  data: T[];
  pagination: { total: number; limit: number; offset: number };
  source: "api" | "sample";
};

