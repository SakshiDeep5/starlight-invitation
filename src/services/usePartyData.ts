import { useCallback, useEffect, useState } from "react";
import { partyData, type PartyData, type Wish } from "@/data/partyData";

export type RSVPPayload = {
  name: string;
  attending: "yes" | "no";
  guests: number;
  songRequest: string;
};

/**
 * Data abstraction layer.
 * Today this reads from the local mock file. To move to a real backend,
 * change ONLY the three functions below (fetchPartyData / submitRSVP / addWish).
 * No page component talks to `partyData` directly.
 */
async function fetchPartyData(): Promise<PartyData> {
  // Backend swap point: return await api.get("/party")
  await new Promise((r) => setTimeout(r, 350));
  return partyData;
}

async function postRSVP(payload: RSVPPayload): Promise<{ ok: true; id: string }> {
  // Backend swap point: return await api.post("/rsvp", payload)
  await new Promise((r) => setTimeout(r, 600));
  console.info("RSVP submitted (mock)", payload);
  return { ok: true, id: `rsvp-${Date.now()}` };
}

async function postWish(name: string, message: string): Promise<Wish> {
  // Backend swap point: return await api.post("/wishes", { name, message })
  await new Promise((r) => setTimeout(r, 400));
  return {
    id: `w-${Date.now()}`,
    name: name.trim() || "A friend of the camp",
    message: message.trim(),
    createdAt: new Date().toISOString().slice(0, 10),
  };
}

export function usePartyData() {
  const [data, setData] = useState<PartyData | null>(null);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    fetchPartyData()
      .then((result) => {
        if (!active) return;
        setData(result);
        setWishes(result.wishes);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        // Graceful fallback: never leave the invitation blank.
        setData(partyData);
        setWishes(partyData.wishes);
        setError("We had trouble reaching the camp. Showing the last known details.");
      })
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const submitRSVP = useCallback(async (payload: RSVPPayload) => {
    return postRSVP(payload);
  }, []);

  const addWish = useCallback(async (name: string, message: string) => {
    const wish = await postWish(name, message);
    setWishes((prev) => [wish, ...prev]);
    return wish;
  }, []);

  return { data, wishes, isLoading, error, submitRSVP, addWish };
}
