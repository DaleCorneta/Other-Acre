import placesContent from "../data/placesContent.json";
import type { PlacesContent } from "../types";

export async function getPlacesContent(): Promise<PlacesContent> {
  return Promise.resolve(placesContent as PlacesContent);
}
