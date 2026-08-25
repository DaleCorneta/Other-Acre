import { getHomeContent } from "../services/homeContentService";

export async function homeLoader() {
  return getHomeContent();
}
