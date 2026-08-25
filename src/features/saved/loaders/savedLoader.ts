import { getSavedContent } from "../services/savedContentService";

export async function savedLoader() {
  return getSavedContent();
}
