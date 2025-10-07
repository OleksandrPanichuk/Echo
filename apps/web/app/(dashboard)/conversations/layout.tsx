import { ConversationsLayout } from "@/modules/dashboard/ui/layouts/conversations-layout";
import { PropsWithChildren } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  return <ConversationsLayout>{children}</ConversationsLayout>;
};

export default Layout;
