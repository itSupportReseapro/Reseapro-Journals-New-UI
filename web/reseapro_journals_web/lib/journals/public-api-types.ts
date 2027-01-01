export type PublicApiErrorEnvelope = {
  ok: false;
  message?: string;
  details?: { code?: string; issues?: Array<{ in?: string; path?: string; message?: string }> };
  request_id?: string;
};

export type PublicApiSuccess<T> = {
  ok: true;
  message: string;
  data: T;
};

export type PublicJournalListRecord = {
  public_id: string;
  name: string;
  short_name: string;
  journal_code: string;
  slug: string;
  subject?: string | null;
  subjects?: Array<{ name: string; is_primary?: boolean }> | null;
  issn?: { print?: string; online?: string } | null;
  access_type: "open_access" | "closed_access" | "hybrid";
  publication_frequency_id?: number | null;
  publication_frequency?: string | null;
  publication_mode?: "online" | "print" | "both" | null;
  established_year?: number | null;
  language_code?: string | null;
  website_url?: string | null;
  description?: string | null;
  accepts_submissions: boolean;
  status?: string;
  logo?: string | null;
  cover_image?: string | null;
};

export type PublicJournalListingResponse = PublicApiSuccess<PublicJournalListRecord[]> & {
  pagination: { total: number; limit: number; offset: number };
};

export type PublicJournalContent = {
  content_type: string;
  title: string;
  content_html: string;
  language_code: string;
  seo_title: string | null;
  seo_description: string | null;
};

export type PublicJournalDetailResponse = PublicApiSuccess<{
  journal: PublicJournalListRecord;
  subjects?: Array<{ id: number; code: string; name: string; is_primary: boolean }>;
  highlights?: Array<{
    highlight_type?: string | null;
    title: string;
    highlight_value?: string | null;
    description: string | null;
    icon_key?: string | null;
    external_url: string | null;
    sort_order: number;
  }>;
  indexing: Array<{
    code: string;
    name: string;
    logo?: string | null;
    logo_url?: string | null;
    logo_image?: string | null;
    image_url?: string | null;
    indexing_url: string | null;
    indexed_at: string | null;
  }>;
  author_instructions?: Array<{
    instruction_key: string;
    section_title: string;
    content_html: string;
    effective_from: string | null;
    sort_order: number;
  }>;
  policies?: Array<{
    title: string;
    content_html: string;
    requires_acknowledgment: boolean;
    effective_from: string | null;
    effective_to: string | null;
  }>;
  contacts: Array<{
    contact_type: string;
    contact_name: string;
    email: string | null;
    phone: string | null;
    alternate_phone: string | null;
    address_line_1: string | null;
    address_line_2: string | null;
    city: string | null;
    state: string | null;
    country_code: string | null;
    postal_code: string | null;
    is_primary: boolean;
  }>;
  social_links: Array<{ platform: string; url: string; sort_order: number }>;
  assets: Array<{
    asset_type: string;
    file_name: string;
    mime_type: string;
    file_size_bytes: number;
    alt_text: string | null;
    sort_order: number;
  }>;
  apc: Array<{ amount: number | string; currency: string }>;
  publication_timeline?: PublicPublicationTimelineRecord[];
  history: Array<{
    event_type: string;
    title: string;
    description?: string;
    event_date: string;
    sort_order: number;
  }>;
  about?: PublicJournalContent[] | null;
  aim_and_scope?: PublicJournalContent[] | null;
}>;

export type PublicPublicationTimelineRecord = {
  first_decision_days?: number | string;
  review_days?: number | string;
  submission_to_final_decision_days?: number | string;
  acceptance_to_publication_days?: number | string;
};

export type PublicArchivedArticle = {
  public_id: string;
  title: string;
  authors?: string[] | null;
  article_type?: string | null;
  volume?: string | number | null;
  issue?: string | number | null;
  article_number?: string | number | null;
  page_start?: string | number | null;
  page_end?: string | number | null;
  doi?: string | null;
  published_at?: string | null;
};

export type PublicArticle = PublicArchivedArticle & {
  content_html: string;
  stage?: "archive" | "articles-in-press" | string | null;
  download_url?: string | null;
};

export type PublicArticleResponse = PublicApiSuccess<PublicArticle>;

export type PublicArticleInPress = {
  public_id: string;
  title: string;
  authors?: string[] | null;
  article_type?: string | null;
  abstract?: string | null;
  doi?: string | null;
  accepted_date?: string | null;
  online_date?: string | null;
};

export type PublicArticlesInPressResponse = PublicApiSuccess<PublicArticleInPress[]> & {
  pagination: { total: number; limit: number; offset: number };
};

export type PublicArchiveResponse = PublicApiSuccess<PublicArchivedArticle[]> & {
  pagination: { total: number; limit: number; offset: number };
};

export type PublicPublicationTimelineResponse = PublicApiSuccess<PublicPublicationTimelineRecord[]>;

export type JournalListQuery = {
  q?: string;
  public_id?: string;
  slug?: string;
  subject_id?: string;
  access_type?: "open_access" | "closed_access" | "hybrid";
  publication_frequency_id?: string;
  indexing_service_id?: string;
  accepts_submissions?: "true" | "false";
  include?: string;
  sort?: "name" | "short_name" | "journal_code" | "established_year";
  order?: "asc" | "desc";
  limit?: number;
  offset?: number;
};

