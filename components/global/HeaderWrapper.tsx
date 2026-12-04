import { getActiveGroups } from "@/lib/group-config";
import Header from "./header";

export default async function HeaderWrapper() {
  const hostingGroups = await getActiveGroups();
  return <Header hostingGroups={hostingGroups} />;
}
