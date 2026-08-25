import { getAdminContent } from "../services/adminService";

export async function adminLoader() {
  return getAdminContent();
}
