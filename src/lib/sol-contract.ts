import { z } from "zod";

export const solConversationSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  updatedAt: z.string(),
  lastMessageAt: z.string().nullable(),
  busy: z.boolean(),
  generationId: z.uuid().nullable(),
});

export const solMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  clientMessageId: z.uuid().nullable(),
});

export const solSessionSchema = z.object({
  active: z.boolean(),
  conversations: z.array(solConversationSchema),
});

export const solConversationResponseSchema = z.object({
  conversation: solConversationSchema,
  messages: z.array(solMessageSchema),
});

export const solErrorSchema = z.object({
  error: z.string(),
  code: z.string().optional(),
});

export type SolConversation = z.infer<typeof solConversationSchema>;
export type SolMessage = z.infer<typeof solMessageSchema>;
