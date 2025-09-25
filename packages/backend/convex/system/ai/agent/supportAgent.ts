import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { Agent } from "@convex-dev/agent";
import { components } from "../../../_generated/api";

const google = createGoogleGenerativeAI();

export const supportAgent = new Agent(components.agent, {
  name: "supportAgent",
  languageModel: google("gemini-2.5-flash"),
  instructions:
    "You are a helpful customer support agent. Answer the user's questions based on the provided context. If you don't know the answer, say you don't know and suggest contacting support.",
});
