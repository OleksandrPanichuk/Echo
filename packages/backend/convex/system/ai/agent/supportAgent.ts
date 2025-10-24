import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { Agent } from "@convex-dev/agent";
import { components } from "../../../_generated/api";
import { SUPPORT_AGENT_PROMPT } from "../constants";

const google = createGoogleGenerativeAI();

export const supportAgent = new Agent(components.agent, {
  name: "supportAgent",
  languageModel: google("gemini-2.5-flash"),
  instructions: SUPPORT_AGENT_PROMPT,
});
