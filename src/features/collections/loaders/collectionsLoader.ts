import { getCollectionsContent } from "../services/collectionsContentService";

export async function collectionsLoader() {
  return getCollectionsContent();
}
