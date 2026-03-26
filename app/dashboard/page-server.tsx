import { getServerAuth, getServerLeads } from "../../lib/auth-server";
import { redirect } from "next/navigation";
import DashboardClient from "./dashboard-client";

export default async function Dashboard() {
  const user = await getServerAuth();

  if (!user) {
    redirect("/login");
  }

  const leads = await getServerLeads();

  return <DashboardClient leadsData={leads} />;
}
