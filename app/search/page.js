import { Suspense } from "react";
import JournalFinderPage from "@/components/ui/JournalFinderPage";

export const metadata = {
  title: "Find a Journal | Reseapro Journals",
  description: "Explore Reseapro Journals and find a home for your research.",
};

async function SearchPageContent({ searchParams }) {
  const params = await searchParams;
  const initialQuery = typeof params?.q === "string" ? params.q.trim() : "";

  return <JournalFinderPage initialQuery={initialQuery} />;
}

export default function SearchPage({ searchParams }) {
  return (
    <Suspense fallback={<JournalFinderPage />}>
      <SearchPageContent searchParams={searchParams} />
    </Suspense>
  );
}
