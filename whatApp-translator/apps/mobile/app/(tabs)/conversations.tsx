import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  StatusBar,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import { useConversations } from "../../hooks/useConversations";
import { ConversationItem } from "../../components/ConversationItem";
import { api } from "../../lib/api";

const PURPLE = "#6C47FF";
const DARK = "#0F0F1A";
const GREY = "#6B7280";
const BG = "#F8F7FF";

export default function ConversationsScreen() {
  const { conversations, loading, refresh } = useConversations();
  const [showNew, setShowNew] = useState(false);
  const [email, setEmail] = useState("");
  const [creating, setCreating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleStart = useCallback(async () => {
    setErrorMsg(null);
    if (!email.trim()) return;
    setCreating(true);
    try {
      const { id } = await api.conversations.start({ partnerEmail: email.trim().toLowerCase() });
      setShowNew(false);
      setEmail("");
      router.push(`/chat/${id}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not start conversation");
    } finally {
      setCreating(false);
    }
  }, [email]);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Messages</Text>
          <Text style={styles.headerSub}>Auto-translated for everyone</Text>
        </View>
        <TouchableOpacity
          style={styles.newBtn}
          onPress={() => { setShowNew(true); setErrorMsg(null); }}
          activeOpacity={0.8}
        >
          <Text style={styles.newBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {/* New conversation sheet */}
      {showNew && (
        <View style={styles.newSheet}>
          <Text style={styles.sheetTitle}>Start a conversation</Text>
          <Text style={styles.sheetSub}>
            Enter the email of the person you want to chat with
          </Text>
          {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}
          <TextInput
            style={styles.sheetInput}
            placeholder="partner@example.com"
            placeholderTextColor={GREY}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoFocus
          />
          <View style={styles.sheetRow}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => { setShowNew(false); setEmail(""); }}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.startBtn, creating && styles.btnDisabled]}
              onPress={handleStart}
              disabled={creating}
              activeOpacity={0.85}
            >
              {creating ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.startText}>Start Chat</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* List */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={PURPLE} size="large" />
        </View>
      ) : conversations.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyGlyph}>💬</Text>
          <Text style={styles.emptyTitle}>No conversations yet</Text>
          <Text style={styles.emptySub}>
            Tap "+ New" to start a translated chat
          </Text>
        </View>
      ) : (
        <FlatList
          data={conversations}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ConversationItem
              conversation={item}
              onPress={() => router.push(`/chat/${item.id}`)}
            />
          )}
          onRefresh={refresh}
          refreshing={loading}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: DARK,
    letterSpacing: -0.5,
  },
  headerSub: { fontSize: 12, color: GREY, marginTop: 2 },
  newBtn: {
    backgroundColor: PURPLE,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  newBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  newSheet: {
    margin: 16,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: DARK,
    marginBottom: 6,
  },
  sheetSub: { fontSize: 13, color: GREY, marginBottom: 16 },
  error: {
    color: "#EF4444",
    fontSize: 13,
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  sheetInput: {
    backgroundColor: "#F8F7FF",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: DARK,
    marginBottom: 14,
  },
  sheetRow: { flexDirection: "row", gap: 10 },
  cancelBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 13,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    alignItems: "center",
  },
  cancelText: { color: GREY, fontWeight: "600", fontSize: 14 },
  startBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 13,
    backgroundColor: PURPLE,
    alignItems: "center",
  },
  btnDisabled: { opacity: 0.6 },
  startText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  list: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 24 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
  emptyGlyph: { fontSize: 52, marginBottom: 16 },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: DARK,
    marginBottom: 8,
    textAlign: "center",
  },
  emptySub: { fontSize: 14, color: GREY, textAlign: "center", lineHeight: 20 },
});
