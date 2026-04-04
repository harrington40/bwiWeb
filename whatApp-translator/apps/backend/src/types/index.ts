export type AIProvider = "deepseek" | "openai";

export type MessageStatus = "sent" | "translated" | "translation_failed";

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  originalText: string;
  originalLanguage: string;
  translatedText: string | null;
  targetLanguage: string;
  provider: AIProvider | null;
  status: MessageStatus;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participantA: string;
  participantB: string;
  languageA: string;
  languageB: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  preferredLanguage: string;
  avatarUrl: string | null;
  createdAt: string;
}

// ─── Translation service types ──────────────────────────────────────────────

export interface TranslateInput {
  text: string;
  from?: string;
  to: string;
}

export interface TranslateResult {
  translatedText: string;
  detectedSourceLanguage?: string;
  provider: AIProvider;
  latencyMs: number;
}

// ─── API request / response ──────────────────────────────────────────────────

export interface SendMessageBody {
  conversationId: string;
  originalText: string;
  originalLanguage: string;
  targetLanguage: string;
}

export interface ApiError {
  error: string;
  code?: string;
}
