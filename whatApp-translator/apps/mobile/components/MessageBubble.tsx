import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MessageDTO } from "../types";

const PURPLE = "#6C47FF";
const MINE_BG = PURPLE;
const THEIRS_BG = "#FFFFFF";
const DARK = "#0F0F1A";
const GREY = "#6B7280";

interface Props {
  message: MessageDTO;
  isMine: boolean;
  onRetry?: (id: string) => void;
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function MessageBubble({ message, isMine, onRetry }: Props) {
  const failed = message.status === "translation_failed";
  const pending = message.status === "sent";

  return (
    <View style={[styles.wrapper, isMine ? styles.wrapperRight : styles.wrapperLeft]}>
      <View
        style={[
          styles.bubble,
          isMine ? styles.bubbleMine : styles.bubbleTheirs,
          failed && styles.bubbleFailed,
        ]}
      >
        {/* Original text */}
        <Text style={[styles.originalText, isMine ? styles.textMine : styles.textTheirs]}>
          {message.originalText}
        </Text>

        {/* Divider + translated */}
        {message.translatedText && !failed && (
          <>
            <View style={[styles.divider, isMine ? styles.dividerMine : styles.dividerTheirs]} />
            <View style={styles.translationRow}>
              <Text style={styles.translationIcon}>🌐</Text>
              <Text
                style={[
                  styles.translatedText,
                  isMine ? styles.translatedMine : styles.translatedTheirs,
                ]}
              >
                {message.translatedText}
              </Text>
            </View>
          </>
        )}

        {/* Pending */}
        {pending && !message.translatedText && (
          <View style={styles.pendingRow}>
            <Text style={[styles.pendingText, isMine && styles.pendingMine]}>
              Translating…
            </Text>
          </View>
        )}

        {/* Failed */}
        {failed && (
          <View style={styles.failedRow}>
            <Text style={styles.failedText}>Translation failed</Text>
            {onRetry && (
              <TouchableOpacity
                onPress={() => onRetry(message.id)}
                style={styles.retryBtn}
              >
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Timestamp + provider */}
        <View style={styles.meta}>
          {message.provider && (
            <Text style={[styles.provider, isMine ? styles.providerMine : styles.providerTheirs]}>
              {message.provider === "deepseek" ? "DeepSeek" : "GPT-4o"}
            </Text>
          )}
          <Text style={[styles.time, isMine ? styles.timeMine : styles.timeTheirs]}>
            {formatTime(message.createdAt)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 4,
    marginHorizontal: 16,
    maxWidth: "80%",
  },
  wrapperRight: { alignSelf: "flex-end" },
  wrapperLeft: { alignSelf: "flex-start" },
  bubble: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleMine: {
    backgroundColor: MINE_BG,
    borderBottomRightRadius: 4,
    shadowColor: PURPLE,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  bubbleTheirs: {
    backgroundColor: THEIRS_BG,
    borderBottomLeftRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  bubbleFailed: { borderWidth: 1.5, borderColor: "#FCA5A5" },
  originalText: { fontSize: 15, lineHeight: 21 },
  textMine: { color: "#fff" },
  textTheirs: { color: DARK },
  divider: { height: 1, marginVertical: 8 },
  dividerMine: { backgroundColor: "rgba(255,255,255,0.25)" },
  dividerTheirs: { backgroundColor: "#F3F4F6" },
  translationRow: { flexDirection: "row", alignItems: "flex-start", gap: 6 },
  translationIcon: { fontSize: 12, marginTop: 2 },
  translatedText: { fontSize: 13, lineHeight: 18, flex: 1, fontStyle: "italic" },
  translatedMine: { color: "rgba(255,255,255,0.85)" },
  translatedTheirs: { color: "#6B7280" },
  pendingRow: { marginTop: 6 },
  pendingText: { fontSize: 12, color: "#9CA3AF", fontStyle: "italic" },
  pendingMine: { color: "rgba(255,255,255,0.6)" },
  failedRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 8,
  },
  failedText: { fontSize: 12, color: "#EF4444" },
  retryBtn: {
    backgroundColor: "#FEE2E2",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  retryText: { color: "#EF4444", fontSize: 12, fontWeight: "700" },
  meta: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginTop: 6,
    gap: 6,
  },
  time: { fontSize: 10 },
  timeMine: { color: "rgba(255,255,255,0.6)" },
  timeTheirs: { color: "#9CA3AF" },
  provider: { fontSize: 9, fontWeight: "600", letterSpacing: 0.3 },
  providerMine: { color: "rgba(255,255,255,0.5)" },
  providerTheirs: { color: "#D1D5DB" },
});
