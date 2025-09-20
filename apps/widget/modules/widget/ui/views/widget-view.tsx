"use client";
import { WidgetAuthScreen } from "@/modules/widget/ui/screens/widget-auth-screen";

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
      <WidgetAuthScreen />
      {/*<WidgetFooter />*/}
    </main>
  );
};
