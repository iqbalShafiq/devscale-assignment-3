import { Hono } from "hono";
import type { Message, UIStreamRequest } from "@anvia/core";
import { createEventStream } from "@anvia/server";
import { generateCompletionStream } from "../../utils/openai.js";
import { getTripAssistantPrompt } from "./prompts.js";

export const chatRouter = new Hono().post("/", async (c) => {
  const body = (await c.req.json()) as UIStreamRequest;
  const messages = body.messages;

  const input: Message[] | string =
    Array.isArray(messages) && messages.length > 0 ? messages : "Halo";

  const stream = generateCompletionStream(getTripAssistantPrompt(), input);

  return createEventStream(stream, { format: "jsonl" });
});
