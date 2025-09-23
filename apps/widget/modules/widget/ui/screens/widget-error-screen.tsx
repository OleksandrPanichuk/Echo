"use client";

import { useAtomValue } from "jotai";
import { errorMessageAtom } from "@/modules/widget/atoms/widget-atoms";
import { WidgetHeader } from "@/modules/widget/ui/components/widget-header";
import { AlertTriangleIcon } from "lucide-react";

export const WidgetErrorScreen = () => {
  const errorMessage = useAtomValue(errorMessageAtom);
  return (
    <>
      <WidgetHeader>
        <div
          className={
            " font-semibold flex flex-col justify-between gap-y-2 px-2 py-6"
          }
        >
          <p className={" text-3xl "}>Hi there! 👋</p>
          <p className={"text-lg"}>Let&apos;s get you started</p>
        </div>
      </WidgetHeader>
      <div
        className={
          "flex text-muted-foreground flex-1 flex-col items-center justify-center gap-y-4 p-4"
        }
      >
        <AlertTriangleIcon />
        <p className={"text-sm"}>{errorMessage || "Invalid configuration"}</p>
      </div>
    </>
  );
};
