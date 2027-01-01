"use client";

import { useParams } from "next/navigation";
import AthenaDebugPanel from "@/components/debug/AthenaDebugPanel";
import NotFoundPage from "@/components/not-found/NotFoundPage";

export default function JournalNotFound() {
  const { journalId } = useParams<{ journalId: string }>();

  return (
    <>
      <NotFoundPage />
      <AthenaDebugPanel slug={journalId} />
    </>
  );
}
