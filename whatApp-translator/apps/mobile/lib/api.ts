/**
 * API client — all calls go to YOUR backend, never directly to AI providers.
 */
import { tokenStore } from "./supabase";
import {
  ConversationDTO,
  MessageDTO,
  SendMessagePayload,
  UserProfileDTO,
} from "../types";

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:4000";

async function getAuthHeader(): Promise<Record<string, string>> {
  const token = await tokenStore.get();

  if (!token) {
    throw new Error("Not authenticated");
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = await getAuthHeader();

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers as Record<string, string>) },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

// ── Auth (unauthenticated) ────────────────────────────────────────────────────
async function authRequest<T>(path: string, body: object): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
  return data as T;
}

export interface AuthResponse {
  token: string;
  user: UserProfileDTO;
}

export const api = {
  auth: {
    signUp: (body: {
      email: string;
      password: string;
      displayName: string;
      preferredLanguage?: string;
    }): Promise<AuthResponse> => authRequest("/api/auth/sign-up", body),

    signIn: (body: {
      email: string;
      password: string;
    }): Promise<AuthResponse> => authRequest("/api/auth/sign-in", body),
  },

  // ── User ──────────────────────────────────────────────────────────────────
  users: {
    me: (): Promise<UserProfileDTO> => request("/api/users/me"),
    update: (
      body: Partial<Pick<UserProfileDTO, "displayName" | "preferredLanguage" | "avatarUrl">>
    ): Promise<UserProfileDTO> =>
      request("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify(body),
      }),
    updateLanguage: (lang: string): Promise<UserProfileDTO> =>
      request("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify({ preferredLanguage: lang }),
      }),
    search: (email: string): Promise<UserProfileDTO[]> =>
      request(`/api/users/search?email=${encodeURIComponent(email)}`),
  },

  // ── Conversations ──────────────────────────────────────────────────────────
  conversations: {
    list: (): Promise<ConversationDTO[]> => request("/api/conversations"),
    get: (id: string): Promise<ConversationDTO> =>
      request(`/api/conversations/${id}`),
    create: (body: {
      participantBId: string;
      languageA: string;
      languageB: string;
    }): Promise<ConversationDTO> =>
      request("/api/conversations", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    start: (body: { partnerEmail: string }): Promise<{ id: string }> =>
      request("/api/conversations/start", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },

  // ── Messages ───────────────────────────────────────────────────────────────
  messages: {
    list: (conversationId: string): Promise<MessageDTO[]> =>
      request(`/api/messages?conversationId=${conversationId}`),
    send: (body: SendMessagePayload): Promise<{ id: string; status: string }> =>
      request("/api/messages", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    retry: (messageId: string): Promise<{ id: string; status: string }> =>
      request(`/api/messages/${messageId}/retry`, { method: "POST" }),
  },
};


async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const headers = await getAuthHeader();

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers as Record<string, string>) },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

// ── User ──────────────────────────────────────────────────────────────────────

export const api = {
  users: {
    me: (): Promise<UserProfileDTO> => request("/api/users/me"),
    update: (
      body: Partial<Pick<UserProfileDTO, "displayName" | "preferredLanguage" | "avatarUrl">>
    ): Promise<UserProfileDTO> =>
      request("/api/users/me", {
        method: "PATCH",
        body: JSON.stringify(body),
      }),
    search: (email: string): Promise<UserProfileDTO[]> =>
      request(`/api/users/search?email=${encodeURIComponent(email)}`),
  },

  // ── Conversations ──────────────────────────────────────────────────────────
  conversations: {
    list: (): Promise<ConversationDTO[]> => request("/api/conversations"),
    get: (id: string): Promise<ConversationDTO> =>
      request(`/api/conversations/${id}`),
    create: (body: {
      participantBId: string;
      languageA: string;
      languageB: string;
    }): Promise<ConversationDTO> =>
      request("/api/conversations", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },

  // ── Messages ───────────────────────────────────────────────────────────────
  messages: {
    list: (conversationId: string): Promise<MessageDTO[]> =>
      request(`/api/messages?conversationId=${conversationId}`),
    send: (body: SendMessagePayload): Promise<{ id: string; status: string }> =>
      request("/api/messages", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    retry: (messageId: string): Promise<{ id: string; status: string }> =>
      request(`/api/messages/${messageId}/retry`, { method: "POST" }),
  },
};
