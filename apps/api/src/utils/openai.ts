import {
  createCompletionStream,
  type CreateCompletionInput,
} from "@anvia/core";
import { OpenAIClient } from "@anvia/openai";
import { env } from "./env.js";

const client = new OpenAIClient({ apiKey: env.OPENAI_API_KEY });
const completionModel = client.completionModel("gpt-5.6-luna");

export function generateCompletionStream(
  instructions: string,
  input: CreateCompletionInput,
) {
  return createCompletionStream(completionModel, {
    instructions,
    input,
  });
}
