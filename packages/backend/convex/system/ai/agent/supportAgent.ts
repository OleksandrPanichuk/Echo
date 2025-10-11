import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { Agent } from "@convex-dev/agent";
import { components } from "../../../_generated/api";

const google = createGoogleGenerativeAI();

export const supportAgent = new Agent(components.agent, {
  name: "supportAgent",
  languageModel: google("gemini-2.5-flash"),
  instructions: `You are a customer support agent. Use "resolveConversation" tool when user expresses finalization of conversation. Use "escalateConversation" tool when user requests to speak to a human or if you are unable to help the user. Always respond in a helpful and professional manner.`,
});
