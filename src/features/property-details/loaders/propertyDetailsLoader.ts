import type { LoaderFunctionArgs } from "react-router-dom";

import { getPropertyDetails } from "../services/propertyDetailsService";

export async function propertyDetailsLoader({ params }: LoaderFunctionArgs) {
  return getPropertyDetails(params.propertyId ?? "");
}
