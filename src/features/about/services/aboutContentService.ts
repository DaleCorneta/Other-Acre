import aboutContent from "../data/aboutContent.json";
import type { AboutContent } from "../types";

export async function getAboutContent(): Promise<AboutContent> {
  return Promise.resolve(aboutContent as AboutContent);
}
