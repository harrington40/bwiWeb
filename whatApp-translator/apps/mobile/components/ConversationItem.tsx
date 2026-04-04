import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ConversationDTO } from "../types";

const PURPLE = "#6C47FF";
const DARK = "#0F0F1A";
const GREY = "#6B7280";

function getInitial(name: string) {
  return (name?.[0] ?? "?").toUpperCase();
}

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
  if (diffDays === 0)
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  if (diffDays === 1) return "Yesterday";
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

interface Props {
  conversation: ConversationDTO;
  onPress: () => void;
}

export function ConversationItem({ conversation, onPress }: Props) {
  const partnerName =
    conversation.partnerName ?? conversation.partnerEmail ?? "Unknown";
  const lastMsg = conversation.lastMessage;
  const time = conversation.updatedAt ? formatTime(conversation.updatedAt) : "";
  const initial = getInitial(partnerName);

  const avatarColors = [
    "#6C47FF", "#10B981", "#F59E0B", "#EF4444", "#3B82F6", "#EC4899",
  ];
  const colorIndex =
    partnerName.charCodeAt(0) % avatarColors.length;
  const avatarColor = avatarColors[colorIndex];

  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={[styles.avatar, { backgroundColor: avatarColor + "22" }]}>
        <Text style={[styles.avatarText, { color: avatarColor }]}>
          {initial}
        </Text>
      </View>
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {partnerName}
          </Text>
          <Text style={styles.time}>{time}</Text>
        </View>
        {lastMsg ? (
          <Text style={styles.preview} numberOfLines={1}>
            {lastMsg}
          </Text>
        ) : (
          <Text style={[styles.preview, styles.previewEmpty]}>
            No messages yet
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  avatarText: { fontSize: 20, fontWeight: "700" },
  body: { flex: 1 },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: DARK,
    flex: 1,
    marginRight: 8,
  },
  time: { fontSize: 11, color: GREY },
  preview: { fontSize: 13, color: GREY, lineHeight: 18 },
  previewEmpty: { fontStyle: "italic" },
});
