import { Id } from "@workspace/backend/_generated/dataModel";
import { ConversationIdView } from "@/modules/dashboard/ui/views/conversation-id-view";

interface IPageProps {
  params: Promise<{
    conversationId: Id<"conversations">;
  }>;
}

const Page = async ({ params }: IPageProps) => {
  const { conversationId } = await params;
  return <ConversationIdView conversationId={conversationId} />;
};

export default Page;
