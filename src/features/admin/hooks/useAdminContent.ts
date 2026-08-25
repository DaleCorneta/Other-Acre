import { useOutletContext } from "react-router-dom";

import type { AdminWorkspaceContent } from "../types";

export function useAdminContent() {
  return useOutletContext<AdminWorkspaceContent>();
}
