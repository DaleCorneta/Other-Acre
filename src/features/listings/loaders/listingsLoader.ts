import { getListingsContent } from "../services/listingsContentService";

export async function listingsLoader() {
  return getListingsContent();
}
