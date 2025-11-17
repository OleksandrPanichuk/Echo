"use client";

import { ConversationStatusButton } from "@/modules/dashboard/ui/components/conversation-status-button";
import { toUIMessages, useThreadMessages } from "@convex-dev/agent/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@workspace/backend/_generated/api";
import { Doc, Id } from "@workspace/backend/_generated/dataModel";
import {
  AIConversation,
  AIConversationContent,
  AIConversationScrollButton,
} from "@workspace/ui/components/ai/conversation";
import {
  AIInput,
  AIInputButton,
  AIInputSubmit,
  AIInputTextarea,
  AIInputToolbar,
  AIInputTools,
} from "@workspace/ui/components/ai/input";
import {
  AIMessage,
  AIMessageContent,
} from "@workspace/ui/components/ai/message";
import { AIResponse } from "@workspace/ui/components/ai/response";
import { Button } from "@workspace/ui/components/button";
import { DicebearAvatar } from "@workspace/ui/components/dicebear-avatar";
import { Form, FormField } from "@workspace/ui/components/form";
import { InfiniteScrollTrigger } from "@workspace/ui/components/infinite-scroll-trigger";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { useInfiniteScroll } from "@workspace/ui/hooks/use-infinite-scroll";
import { cn } from "@workspace/ui/lib/utils";
import { useAction, useMutation, useQuery } from "convex/react";
import { MoreHorizontalIcon, Wand2Icon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Protect } from "@clerk/nextjs";

interface IConversationIdViewProps {
  conversationId: Id<"conversations">;
}

const formSchema = z.object({
  message: z.string().min(1, "Message is required"),
});

type TFormValues = z.infer<typeof formSchema>;

export const ConversationIdView = ({
  conversationId,
}: IConversationIdViewProps) => {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);

  const form = useForm<TFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const conversation = useQuery(api.private.conversations.getOne, {
    conversationId,
  });

  const messages = useThreadMessages(
    api.private.messages.getMany,
    conversation?.threadId ? { threadId: conversation.threadId } : "skip",
    { initialNumItems: 10 },
  );
  const createMessage = useMutation(api.private.messages.create);
  const enhanceResponse = useAction(api.private.messages.enhanceResponse);

  const updateConversationStatus = useMutation(
    api.private.conversations.updateStatus,
  );

  const handleToggleStatus = async () => {
    if (!conversation) {
      return;
    }

    let newStatus: Doc<"conversations">["status"];

    if (conversation.status === "unresolved") {
      newStatus = "escalated";
    } else if (conversation.status === "escalated") {
      newStatus = "resolved";
    } else {
      newStatus = "unresolved";
    }

    try {
      setIsUpdatingStatus(true);
      await updateConversationStatus({
        conversationId,
        status: newStatus,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsUpdatingStatus(false);
    }
  };

  const handleEnhanceResponse = async () => {
    const currentValue = form.getValues("message");
    try {
      setIsEnhancing(true);
      const response = await enhanceResponse({
        prompt: currentValue,
      });

      form.setValue("message", response);
    } catch (error) {
      console.error(error);
      toast.error("");
    } finally {
      setIsEnhancing(false);
    }
  };

  const onSubmit = async (values: TFormValues) => {
    try {
      await createMessage({
        conversationId,
        prompt: values.message,
      });
      form.reset();
    } catch (error) {
      console.error(error);
    }
  };

  const { canLoadMore, handleLoadMore, topElementRef, isLoadingMore } =
    useInfiniteScroll({
      loadMore: messages.loadMore,
      status: messages.status,
      loadSize: 10,
    });

  if (conversation === undefined || messages.status === "LoadingFirstPage") {
    return <ConversationIdViewLoading />;
  }
  return (
    <div className={"flex h-full flex-col bg-muted"}>
      <header
        className={
          "flex items-center justify-between border-b bg-background p-2.5"
        }
      >
        <Button size={"sm"} variant={"ghost"}>
          <MoreHorizontalIcon />
        </Button>
        {!!conversation && (
          <ConversationStatusButton
            status={conversation.status}
            onClick={handleToggleStatus}
            disabled={isUpdatingStatus}
          />
        )}
      </header>
      <AIConversation className={"max-h-[calc(100vh-180px)] "}>
        <AIConversationContent>
          <InfiniteScrollTrigger
            canLoadMore={canLoadMore}
            isLoadingMore={isLoadingMore}
            onLoadMore={handleLoadMore}
            ref={topElementRef}
          />
          {toUIMessages(messages?.results || []).map((message) => (
            <AIMessage
              from={message.role === "user" ? "assistant" : "user"}
              key={message.id}
            >
              <AIMessageContent>
                <AIResponse>{message.text}</AIResponse>
              </AIMessageContent>
              {message.role === "user" && (
                <DicebearAvatar
                  seed={conversation?.contactSessionId ?? "user"}
                  size={32}
                />
              )}
            </AIMessage>
          ))}
        </AIConversationContent>
        <AIConversationScrollButton />
      </AIConversation>
      <div className={"p-2"}>
        <Form {...form}>
          <AIInput onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              disabled={conversation?.status === "resolved"}
              name={"message"}
              render={({ field }) => (
                <AIInputTextarea
                  disabled={
                    conversation?.status === "resolved" ||
                    form.formState.isSubmitting ||
                    isEnhancing
                  }
                  onChange={field.onChange}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      form.handleSubmit(onSubmit)();
                    }
                  }}
                  placeholder={
                    conversation?.status === "resolved"
                      ? "This conversation has been resolved."
                      : "Type your response as an operator"
                  }
                  value={field.value}
                />
              )}
            />
            <AIInputToolbar>
              <Protect
                condition={(has) => has({ plan: "pro" })}
                fallback={
                  <AIInputTools>
                    <AIInputButton disabled>
                      <Wand2Icon />
                      Enhance (Pro only)
                    </AIInputButton>
                  </AIInputTools>
                }
              >
                <AIInputTools>
                  <AIInputButton
                    disabled={
                      conversation?.status === "resolved" ||
                      isEnhancing ||
                      !form.formState.isValid
                    }
                    onClick={handleEnhanceResponse}
                  >
                    <Wand2Icon />
                    {isEnhancing ? "Enhancing..." : "Enhance"}
                  </AIInputButton>
                </AIInputTools>
              </Protect>
              <div className={"flex-1 flex justify-end"}>
                <AIInputSubmit
                  disabled={
                    conversation?.status === "resolved" ||
                    !form.formState.isValid ||
                    form.formState.isSubmitting ||
                    isEnhancing
                  }
                  status={"ready"}
                  type={"submit"}
                />
              </div>
            </AIInputToolbar>
          </AIInput>
        </Form>
      </div>
    </div>
  );
};

export const ConversationIdViewLoading = () => {
  return (
    <div className="flex h-full flex-col bg-muted">
      <header
        className={
          "flex items-center justify-between border-b bg-background p-2.5"
        }
      >
        <Button size={"sm"} variant={"ghost"}>
          <MoreHorizontalIcon />
        </Button>
      </header>
      <AIConversation className="max-h-[calc(100vh-180px)]">
        <AIConversationContent>
          {Array.from({ length: 8 }, (_, i) => {
            const isUser = i % 2 === 0;
            const widths = ["w-48", "w-60", "w-72"];
            const width = widths[i % widths.length];

            return (
              <div
                className={cn(
                  "group flex w-full items-end justify-end gap-2 py-2 [&>div]:max-w-[80%]",
                  isUser ? "is-user" : "is-assistant flex-row-reverse",
                )}
                key={i}
              >
                <Skeleton
                  className={`h-9 ${width} rounded-lg bg-neutral-200`}
                />
                <Skeleton className={"size-8 rounded-full bg-neutral-200"} />
              </div>
            );
          })}
        </AIConversationContent>
      </AIConversation>
      <div className={"p-2"}>
        <AIInput>
          <AIInputTextarea
            disabled
            placeholder="Type your response as an operator"
          />
          <AIInputToolbar>
            <AIInputTools />
            <AIInputSubmit disabled status="ready" />
          </AIInputToolbar>
        </AIInput>
      </div>
    </div>
  );
};
