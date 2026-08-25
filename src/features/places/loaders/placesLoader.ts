import { getPlacesContent } from "../services/placesContentService";

export async function placesLoader() {
  return getPlacesContent();
}
