import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { invokeLLM } from "./_core/llm";
import { publicProcedure, router } from "./_core/trpc";
import { ENV } from "./_core/env";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(4000),
});

export const aiRouter = router({
  chat: publicProcedure
    .input(
      z.object({
        messages: z.array(messageSchema).min(1).max(12),
      })
    )
    .mutation(async ({ input }) => {
      if (!ENV.forgeApiKey) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message:
            "AI insights are not configured. Set BUILT_IN_FORGE_API_KEY in the server environment and restart the app.",
        });
      }

      try {
        const result = await invokeLLM({
          messages: [
            {
              role: "system",
              content:
                "You are a helpful financial education assistant. Give clear, balanced, practical explanations. Do not claim to access the user's bank, portfolio, or live market data. Do not present predictions or personalized investment instructions as facts. Explain important risks and remind users that your responses are educational, not professional financial advice.",
            },
            ...input.messages,
          ],
          maxTokens: 900,
        });

        const content = result.choices[0]?.message.content;
        const reply =
          typeof content === "string"
            ? content
            : content
                ?.filter(part => part.type === "text")
                .map(part => part.text)
                .join("\n");

        if (!reply?.trim()) {
          throw new Error("The AI provider returned an empty response.");
        }

        return { reply: reply.trim() };
      } catch (error) {
        console.error("[AI] Provider request failed:", error);
        throw new TRPCError({
          code: "BAD_GATEWAY",
          message:
            "The AI provider could not complete the request. Check the server logs and provider configuration, then try again.",
        });
      }
    }),
});
