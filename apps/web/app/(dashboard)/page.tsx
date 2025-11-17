"use client";
import { OrganizationSwitcher } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <div>apps/web</div>
        <div className={"max-w-sm w-full mx-auto"}>Some content</div>
        <OrganizationSwitcher hidePersonal={true} />
      </div>
    </div>
  );
}
