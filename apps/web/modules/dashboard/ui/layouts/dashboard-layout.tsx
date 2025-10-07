import { PropsWithChildren } from "react";
import { AuthGuard, OrganizationGuard } from "@/modules/auth";
import { cookies } from "next/headers";
import { SidebarProvider } from "@workspace/ui/components/sidebar";
import { DashboardSidebar } from "@/modules/dashboard/ui/components/dashboard-sidebar";
import { Provider as JotaiProvider } from "jotai/react";

export const DashboardLayout = async ({ children }: PropsWithChildren) => {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <AuthGuard>
      <OrganizationGuard>
        <JotaiProvider>
          <SidebarProvider defaultOpen={defaultOpen}>
            <DashboardSidebar />
            <main className={"flex flex-1 flex-col"}>{children}</main>
          </SidebarProvider>
        </JotaiProvider>
      </OrganizationGuard>
    </AuthGuard>
  );
};
