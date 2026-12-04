# Journal listing data

The `/journals` route reads records through `lib/journals/journal-service.ts`. It uses the sample list while `JOURNALS_API_URL` is unset. Configure that server-side environment variable with the full public journal-list endpoint to load API data on each request.

## API response

Return an array of journal records directly, or place the array in `items`, `journals`, `results`, or `data`:

```json
{
  "items": [
    {
      "id": "journal-123",
      "title": "Journal of Example Research",
      "coverImage": "https://example.org/journals/example-cover.jpg",
      "coverTheme": "biochemistry",
      "subject": "Life Science",
      "access": "Open Access",
      "volume": 3,
      "issue": 1,
      "keywords": ["biology", "research"]
    }
  ]
}
```

Required fields are `id` (or `uuid`) and `title`. Cover image, subject, access, volume, issue, keywords, and a supported cover theme are optional. If the backend uses different property names or an envelope outside the supported list, adapt only `normalizeJournal` and `getJournalRecords` in `journal-service.ts`; the page and card component keep using the normalized `Journal` type.

## Configure the endpoint

Add this to the app's local `.env.local` (do not prefix it with `NEXT_PUBLIC_`):

```env
JOURNALS_API_URL=https://your-api-host.example/api/journals
```

The URL is read on the server, and the request uses `cache: "no-store"` so updated journal data is requested for each page load. When no URL is configured, the 24 demo records remain visible. A configured API error is shown as a load error instead of silently switching to sample records.
