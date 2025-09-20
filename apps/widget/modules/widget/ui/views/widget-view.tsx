"use client";
import { WidgetFooter } from "@/modules/widget/ui/components/widget-footer";
import { WidgetHeader } from "@/modules/widget/ui/components/widget-header";

interface IWidgetViewProps {
  organizationId: string;
}

export const WidgetView = ({ organizationId }: IWidgetViewProps) => {
  return (
    <main
      className={
        "flex w-full h-full min-h-screen flex-col overflow-hidden rounded-xl border bg-muted"
      }
    >
      <WidgetHeader>
        <div
          className={
            " font-semibold flex flex-col justify-between gap-y-2 px-2 py-6"
          }
        >
          <p className={" text-3xl "}>Hi there! 👋</p>
          <p className={"text-lg"}>How can we help you today?</p>
        </div>
      </WidgetHeader>
      <div className={"flex flex-1"}>Widget View: {organizationId}</div>
      <WidgetFooter />
    </main>
  );
};
