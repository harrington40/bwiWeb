import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { useAuthStore } from "../../store/authStore";
import { tokenStore } from "../../lib/supabase";
import { api } from "../../lib/api";
import { LanguagePicker } from "../../components/LanguagePicker";
import { UserProfileDTO } from "../../types";

const PURPLE = "#6C47FF";
const DARK = "#0F0F1A";
const GREY = "#6B7280";
const BG = "#F8F7FF";

export default function SettingsScreen() {
  const { user, setAuth } = useAuthStore();
  const [profile, setProfile] = useState<UserProfileDTO | null>(null);
  const [lang, setLang] = useState(user?.preferredLanguage ?? "en");
  const [saving, setSaving] = useState(false);
  const [autoDetect, setAutoDetect] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  useEffect(() => {
    api.users.me().then(setProfile).catch(() => {});
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      const updated = await api.users.updateLanguage(lang);
      setAuth(await tokenStore.get() ?? "", updated);
    } catch {}
    setSaving(false);
  }

  async function handleSignOut() {
    await tokenStore.remove();
    setAuth("", null as any);
    router.replace("/(auth)/sign-in");
  }

  const displayName = profile?.displayName ?? user?.displayName ?? "—";
  const email = profile?.email ?? user?.email ?? "—";

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Header */}
        <Text style={styles.pageTitle}>Settings</Text>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {displayName[0]?.toUpperCase() ?? "?"}
            </Text>
          </View>
          <View>
            <Text style={styles.profileName}>{displayName}</Text>
            <Text style={styles.profileEmail}>{email}</Text>
          </View>
        </View>

        {/* Language section */}
        <Text style={styles.sectionLabel}>My Language</Text>
        <View style={styles.card}>
          <Text style={styles.cardHint}>
            Messages sent to you will be translated into this language.
          </Text>
          <LanguagePicker
            label="Language"
            selected={lang}
            onSelect={setLang}
          />
          <TouchableOpacity
            style={[styles.saveBtn, saving && styles.saveBtnDisabled]}
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.85}
          >
            {saving ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.saveBtnText}>Save Language</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Translation preferences */}
        <Text style={styles.sectionLabel}>Translation</Text>
        <View style={styles.card}>
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <Text style={styles.toggleLabel}>Auto-detect language</Text>
              <Text style={styles.toggleSub}>
                Automatically detect the source language
              </Text>
            </View>
            <Switch
              value={autoDetect}
              onValueChange={setAutoDetect}
              trackColor={{ false: "#E5E7EB", true: "#C4B9FF" }}
              thumbColor={autoDetect ? PURPLE : "#9CA3AF"}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <Text style={styles.toggleLabel}>Show translation</Text>
              <Text style={styles.toggleSub}>
                Display translated text below original
              </Text>
            </View>
            <Switch
              value={showTranslation}
              onValueChange={setShowTranslation}
              trackColor={{ false: "#E5E7EB", true: "#C4B9FF" }}
              thumbColor={showTranslation ? PURPLE : "#9CA3AF"}
            />
          </View>
        </View>

        {/* About */}
        <Text style={styles.sectionLabel}>About</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Translation engine</Text>
            <Text style={styles.infoValue}>DeepSeek + GPT-4o</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
        </View>

        {/* Sign out */}
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={handleSignOut}
          activeOpacity={0.8}
        >
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },
  scroll: { padding: 20, paddingBottom: 48 },
  pageTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F0F1A",
    letterSpacing: -0.5,
    marginBottom: 20,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#EDE9FF",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 22, fontWeight: "700", color: PURPLE },
  profileName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0F0F1A",
    marginBottom: 2,
  },
  profileEmail: { fontSize: 13, color: GREY },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: GREY,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 10,
    marginTop: 4,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHint: { fontSize: 13, color: GREY, marginBottom: 14, lineHeight: 18 },
  divider: { height: 1, backgroundColor: "#F3F4F6", marginVertical: 12 },
  saveBtn: {
    marginTop: 14,
    backgroundColor: PURPLE,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: PURPLE,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleInfo: { flex: 1, marginRight: 12 },
  toggleLabel: { fontSize: 15, fontWeight: "600", color: "#0F0F1A" },
  toggleSub: { fontSize: 12, color: GREY, marginTop: 2 },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
  },
  infoLabel: { fontSize: 14, color: "#0F0F1A" },
  infoValue: { fontSize: 14, color: GREY },
  signOutBtn: {
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 4,
  },
  signOutText: { color: "#EF4444", fontWeight: "700", fontSize: 15 },
});
