import { useState, useEffect, useCallback } from "react";
import { api } from "../lib/api";
import { ConversationDTO } from "../types";

export function useConversations() {
  const [conversations, setConversations] = useState<ConversationDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await api.conversations.list();
      setConversations(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load conversations");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const createConversation = useCallback(
    async (participantBId: string, languageA: string, languageB: string) => {
      const convo = await api.conversations.create({
        participantBId,
        languageA,
        languageB,
      });
      setConversations((prev) => [convo, ...prev]);
      return convo;
    },
    []
  );

  return { conversations, isLoading, error, reload: load, createConversation };
}
