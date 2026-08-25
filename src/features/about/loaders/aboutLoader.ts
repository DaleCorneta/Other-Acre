import { getAboutContent } from "../services/aboutContentService";

export async function aboutLoader() {
  return getAboutContent();
}
