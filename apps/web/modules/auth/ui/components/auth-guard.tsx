"use client";

import { PropsWithChildren } from "react";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { AuthLayout, SignInView } from "@/modules/auth";

export const AuthGuard = ({ children }: PropsWithChildren) => {
  return (
    <>
      <AuthLoading>
        <AuthLayout>
          <p>Loading...</p>
        </AuthLayout>
      </AuthLoading>
      <Authenticated>{children}</Authenticated>
      <Unauthenticated>
        <AuthLayout>
          <SignInView />
        </AuthLayout>
      </Unauthenticated>
    </>
  );
};
