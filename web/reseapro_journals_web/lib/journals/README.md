# Public Journal API integration

The public site uses the Journal Service v1 contract. Requests are unauthenticated GETs and send `Accept: application/json` with `credentials: "omit"`.

## Configuration

Set these values in the web app's `.env.local`, then restart the Next.js server:

```env
NEXT_PUBLIC_JOURNAL_BASE_URL=https://journal-service.example
NEXT_PUBLIC_JOURNAL_WEBSITE_KEY=your-public-website-key
```

The base URL is the service origin without `/api/v1`. Both values are public identifiers, not credentials. Next.js embeds `NEXT_PUBLIC_` values at build time, so rebuild the site after changing them. Browser requests go directly to the public service, so its `CORS_ORIGINS` must include the website's origin. If either value is empty, the app uses its local journal sample data.

## Bound endpoints

- `GET /api/v1/public/{website_key}/journals`: current page binding sends the existing search query plus sort and offset pagination through `hooks/journals/useJournals.ts`.
- `GET /api/v1/public/{website_key}/journals/{slug}`: journal detail, read server-side by the slug route.
- `GET /api/v1/public/{website_key}/journals/{slug}/publication-timeline`: optional timeline metrics for the journal detail page.

List search requests cancel when the query changes, and the hook respects `Retry-After` for 429 responses. The current list UI sends access type and submission filters, plus search and sorting parameters. It does not call the subjects, publication-frequencies, or indexing-services master endpoints.

The shared request and error handling lives in `public-api.ts`; response types are in `public-api-types.ts`, and API-to-page field mapping is in `journal-service.ts`. No API key, JWT, cookie, company header, or caller-supplied tenant ID is sent.

## Data available to existing UI

The list response provides the slug, journal name, access type, ISSNs, description, submission availability, and other listed fields. The detail response supplies subjects, about and aim/scope HTML, indexing entries, journal metadata, and additional sections described in the attached contract. Published `content_html` is rendered as HTML because the contract states it is sanitized by the public service. About/aim content is selected for the journal's language code when available.

The detail page currently binds the journal title, ISSN, access type, about, aim/scope, indexing entries, and journal glance values. A publication frequency label is displayed only when it is present on the journal detail record; the site does not look it up through a master endpoint. The UI renders a generated cover theme because the public response has no cover URL.

## Contract fields without matching UI or endpoints

- There is no article, issue, volume, archive, editorial-board, or per-section endpoint. `Latest Journal` therefore has no live API data and remains sample-only; it is hidden when the API response contains no articles.
- The API does not return cover/asset delivery URLs, only asset metadata. Do not build image URLs from file names.
- Subject, frequency, and indexing master endpoints are not called. The detail response still supplies the journal's mapped subject and indexing entries.
- The listing mapper uses an optional `subject` string when the service provides one. The reviewed contract's journal-list example omits that field, so API-backed cards will have no subject unless the list response includes it. Volume/issue numbers and keywords are also omitted from API-backed cards.
- The author information form has no matching submission endpoint. Detail contacts are public contact records, not a form-submission contract, so the form remains a UI placeholder.
- Author instructions and publication policies are rendered on journal-specific inner pages when matching API content is available. The instruction pages match by instruction key or section title, and the policy pages match recognized policy titles.
- Journal highlights are shown in a journal-specific “Journal Highlights” dropdown. Each internal page route is derived from the normalized `highlight_type`; entries with missing or colliding route IDs are omitted from this menu to avoid ambiguous destinations. The page shows the API title and description as plain text. The API contract has no dedicated internal URL or rich page-content field for highlights, so `external_url` is not used for internal navigation and descriptions are not rendered as HTML. Highlight metrics remain available in Journal Glance.
- Contacts, social links, assets, and history have no corresponding sections in the current detail UI.
- The API has no first-letter filter. The existing alphabet control filters only the currently loaded result page.

The actual service origin and website key must be provided for the target deployment. The contract's example values are illustrative, and the configured website key must have an active public mapping in Central Auth. For browser-readable `Retry-After` and `x-request-id` response headers, the service CORS policy must expose those headers to the site origin.

The configured development service was smoke-tested on 2026-12-31. The journals listing, publication timeline, and archive endpoints returned `200 OK`, and `ai-robotics` was present in the listing. Journal detail requests returned empty `500` responses for the tested slugs, so `journal-service.ts` falls back to the verified listing record for the detail page instead of turning a temporary service failure into a 404. Detail-only sections remain unavailable until the detail endpoint is fixed upstream.
