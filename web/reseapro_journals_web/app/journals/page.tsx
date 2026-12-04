import AllJournalsPage from "./page-client";
import { getJournals } from "@/lib/journals/journal-service";

export const metadata = {
  title: "All Journals | Reseapro Journals",
  description: "Browse and search journals published by Reseapro Journals.",
};

export default async function JournalsPage() {
  try {
    const journals = await getJournals();
    return <AllJournalsPage journals={journals} />;
  } catch {
    return (
      <AllJournalsPage
        journals={[]}
        loadError="The journal list is temporarily unavailable. Please try again later."
      />
    );
  }
}
