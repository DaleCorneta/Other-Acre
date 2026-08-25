import listingsContent from "../data/listingsContent.json";
import type { ListingsContent } from "../types";

export async function getListingsContent(): Promise<ListingsContent> {
  return Promise.resolve(listingsContent as ListingsContent);
}
