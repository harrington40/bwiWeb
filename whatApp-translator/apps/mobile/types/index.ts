export type AIProvider = "deepseek" | "openai";
export type MessageStatus = "sent" | "translated" | "translation_failed";

export interface MessageDTO {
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

export interface ConversationDTO {
  id: string;
  participantAId: string;
  participantBId: string;
  languageA: string;
  languageB: string;
  createdAt: string;
  updatedAt: string;
  profiles?: UserProfileDTO;
}

export interface UserProfileDTO {
  id: string;
  email: string;
  displayName: string;
  preferredLanguage: string;
  avatarUrl: string | null;
  createdAt: string;
}

export interface SendMessagePayload {
  conversationId: string;
  originalText: string;
  originalLanguage: string;
  targetLanguage: string;
}

export interface LanguageOption {
  code: string;
  label: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "it", label: "Italian" },
  { code: "pt", label: "Portuguese" },
  { code: "ru", label: "Russian" },
  { code: "zh", label: "Chinese (Simplified)" },
  { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" },
  { code: "ar", label: "Arabic" },
  { code: "hi", label: "Hindi" },
  { code: "tr", label: "Turkish" },
  { code: "pl", label: "Polish" },
  { code: "nl", label: "Dutch" },
];
