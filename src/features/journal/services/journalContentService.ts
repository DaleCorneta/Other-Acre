import journalContent from "../data/journalContent.json";
import type { JournalContent } from "../types";

export async function getJournalContent(): Promise<JournalContent> {
  return Promise.resolve(journalContent as JournalContent);
}
