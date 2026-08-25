import type { LoaderFunctionArgs } from "react-router-dom";

import { getShowcaseDestination } from "../services/showcaseService";

export async function showcaseLoader({ request, params }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const id = params.collectionId ?? params.placeId ?? params.articleId ?? params.storyId ?? params.advisorId ?? params.serviceId ?? params.propertyId;
  return getShowcaseDestination(url.pathname, id, url.search);
}
