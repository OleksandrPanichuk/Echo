import { PropsWithChildren } from "react";
import { AuthGuard, OrganizationGuard } from "@/modules/auth";

const DashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <AuthGuard>
      <OrganizationGuard>{children}</OrganizationGuard>
    </AuthGuard>
  );
};

export default DashboardLayout;
