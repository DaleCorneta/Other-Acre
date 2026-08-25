import { getJournalContent } from "../services/journalContentService";

export async function journalLoader() {
  return getJournalContent();
}
