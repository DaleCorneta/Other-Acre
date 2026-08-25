import homeContent from "../data/homeContent.json";
import type { HomeContent } from "../types";

export async function getHomeContent(): Promise<HomeContent> {
  return Promise.resolve(homeContent as HomeContent);
}
