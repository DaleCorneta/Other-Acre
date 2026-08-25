import adminContent from "../data/adminContent.json";
import { getCollectionsContent } from "../../collections/services/collectionsContentService";
import { getJournalContent } from "../../journal/services/journalContentService";
import { getListingsContent } from "../../listings/services/listingsContentService";
import type { AdminContent, AdminWorkspaceContent } from "../types";

export async function getAdminContent(): Promise<AdminWorkspaceContent> {
  const [listings, journal, collections] = await Promise.all([
    getListingsContent(), getJournalContent(), getCollectionsContent(),
  ]);
  return {
    ...(adminContent as AdminContent),
    inventory: listings.results.items,
    articles: journal.hero.articles,
    collections: collections.hero.items,
  };
}
