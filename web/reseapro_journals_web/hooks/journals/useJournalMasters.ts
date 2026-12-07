"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchPublicJournalMaster, isJournalApiConfigured } from "@/lib/journals/public-api";
import type { JournalPublicMaster, PublicMasterRecord } from "@/lib/journals/public-api-types";

type JournalMasterOptions = Record<JournalPublicMaster, PublicMasterRecord[]>;

const masterNames: JournalPublicMaster[] = [
  "subjects",
  "publication-frequencies",
  "indexing-services",
];

const emptyMasters: JournalMasterOptions = {
  subjects: [],
  "publication-frequencies": [],
  "indexing-services": [],
};

export function useJournalMasters() {
  const apiConfigured = isJournalApiConfigured();
  const [masters, setMasters] = useState<JournalMasterOptions>(emptyMasters);
  const [loading, setLoading] = useState(apiConfigured);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => setRetryCount((count) => count + 1), []);

  useEffect(() => {
    if (!apiConfigured) {
      return;
    }

    const controller = new AbortController();
    void Promise.resolve().then(() => {
      if (controller.signal.aborted) return undefined;
      setLoading(true);
      setError(false);
      return Promise.allSettled(
        masterNames.map(async (master) => {
          const response = await fetchPublicJournalMaster(master, controller.signal);
          return [master, response.data] as const;
        }),
      );
    }).then((results) => {
      if (!results || controller.signal.aborted) return;

      const nextMasters: JournalMasterOptions = { ...emptyMasters };
      let hasFailure = false;
      results.forEach((result) => {
        if (result.status === "fulfilled") {
          nextMasters[result.value[0]] = result.value[1];
        } else {
          hasFailure = true;
        }
      });

      setMasters(nextMasters);
      setError(hasFailure);
      setLoading(false);
    });

    return () => controller.abort();
  }, [apiConfigured, retryCount]);

  return { ...masters, apiConfigured, loading, error, retry };
}
