"use client";

import { PropsWithChildren } from "react";
import { useOrganization } from "@clerk/nextjs";
import { AuthLayout, OrgSelectionView } from "@/modules/auth";

export const OrganizationGuard = ({ children }: PropsWithChildren) => {
  const { organization } = useOrganization();

  if (!organization) {
    return (
      <AuthLayout>
        <OrgSelectionView />
      </AuthLayout>
    );
  }

  return <>{children}</>;
};
