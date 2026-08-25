import collectionsContent from "../data/collectionsContent.json";
import type { CollectionsContent } from "../types";

export async function getCollectionsContent(): Promise<CollectionsContent> {
  return Promise.resolve(collectionsContent as CollectionsContent);
}
