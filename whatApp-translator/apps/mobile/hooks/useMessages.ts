import { useState, useEffect, useCallback, useRef } from "react";
import { api } from "../lib/api";
import { connectSocket } from "../lib/socket";
import { MessageDTO, SendMessagePayload } from "../types";
import { useAuthStore } from "../store/authStore";
import { Socket } from "socket.io-client";

export function useMessages(conversationId: string) {
  const [messages, setMessages] = useState<MessageDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const userId = useAuthStore((s) => s.user?.id);

  // Initial load
  useEffect(() => {
    let cancelled = false;

    api.messages
      .list(conversationId)
      .then((data) => {
        if (!cancelled) {
          setMessages(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [conversationId]);

  // Realtime socket subscription
  useEffect(() => {
    let mounted = true;

    connectSocket().then((socket) => {
      if (!mounted) return;
      socketRef.current = socket;
      socket.emit("join:conversation", conversationId);

      socket.on(
        "message:translated",
        (payload: {
          messageId: string;
          translatedText: string;
          provider: string;
          status: string;
        }) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === payload.messageId
                ? {
                    ...m,
                    translatedText: payload.translatedText,
                    provider: payload.provider as MessageDTO["provider"],
                    status: "translated",
                  }
                : m
            )
          );
        }
      );

      socket.on("message:failed", ({ messageId }: { messageId: string }) => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === messageId ? { ...m, status: "translation_failed" } : m
          )
        );
      });
    });

    return () => {
      mounted = false;
      socketRef.current?.emit("leave:conversation", conversationId);
      socketRef.current?.off("message:translated");
      socketRef.current?.off("message:failed");
    };
  }, [conversationId]);

  const sendMessage = useCallback(
    async (payload: SendMessagePayload) => {
      // Optimistic pending bubble
      const tempId = `temp-${Date.now()}`;
      const pendingMsg: MessageDTO = {
        id: tempId,
        conversationId: payload.conversationId,
        senderId: userId ?? "",
        originalText: payload.originalText,
        originalLanguage: payload.originalLanguage,
        translatedText: null,
        targetLanguage: payload.targetLanguage,
        provider: null,
        status: "sent",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, pendingMsg]);

      try {
        const { id } = await api.messages.send(payload);
        // Replace temp with real id from server
        setMessages((prev) =>
          prev.map((m) => (m.id === tempId ? { ...m, id } : m))
        );
      } catch (err) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === tempId ? { ...m, status: "translation_failed" } : m
          )
        );
      }
    },
    [userId]
  );

  const retryMessage = useCallback(async (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, status: "sent" } : m))
    );
    await api.messages.retry(messageId);
  }, []);

  return { messages, isLoading, error, sendMessage, retryMessage };
}
