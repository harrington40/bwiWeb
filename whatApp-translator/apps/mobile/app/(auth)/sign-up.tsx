import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ScrollView,
  StatusBar,
} from "react-native";
import { Link, router } from "expo-router";
import { api } from "../../lib/api";
import { tokenStore } from "../../lib/supabase";
import { useAuthStore } from "../../store/authStore";
import { LanguagePicker } from "../../components/LanguagePicker";

const PURPLE = "#6C47FF";
const PURPLE_LIGHT = "#EDE9FF";
const DARK = "#0F0F1A";
const GREY = "#6B7280";
const SURFACE = "#F8F7FF";

export default function SignUpScreen() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("en");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const setAuth = useAuthStore((s) => s.setAuth);

  async function handleSignUp() {
    setErrorMsg(null);
    if (!displayName.trim() || !email.trim() || !password) {
      setErrorMsg("Please fill in all fields.");
      return;
    }
    if (password.length < 8) {
      setErrorMsg("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      const { token, user } = await api.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        displayName: displayName.trim(),
        preferredLanguage,
      });
      await tokenStore.set(token);
      setAuth(token, user);
      router.replace("/(tabs)/conversations");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Sign-up failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logo}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoGlyph}>🌐</Text>
          </View>
          <Text style={styles.appName}>WhatApp</Text>
          <Text style={styles.tagline}>Create your translator account</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Get started</Text>

          {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

          <Text style={styles.label}>Display name</Text>
          <TextInput
            style={styles.input}
            placeholder="Your name"
            placeholderTextColor={GREY}
            value={displayName}
            onChangeText={setDisplayName}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={GREY}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Min 8 characters"
            placeholderTextColor={GREY}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.label}>My language</Text>
          <LanguagePicker
            label="My language"
            selected={preferredLanguage}
            onSelect={setPreferredLanguage}
          />

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleSignUp}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnText}>Create Account</Text>
            )}
          </TouchableOpacity>

          <Link href="/(auth)/sign-in" asChild>
            <TouchableOpacity style={styles.linkRow}>
              <Text style={styles.linkText}>
                Already have an account?{" "}
                <Text style={styles.linkAccent}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#fff" },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logo: { alignItems: "center", marginBottom: 28 },
  logoIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: PURPLE_LIGHT,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  logoGlyph: { fontSize: 32 },
  appName: {
    fontSize: 26,
    fontWeight: "800",
    color: DARK,
    letterSpacing: -0.5,
  },
  tagline: { fontSize: 13, color: GREY, marginTop: 4 },
  card: {
    backgroundColor: SURFACE,
    borderRadius: 24,
    padding: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    color: DARK,
    marginBottom: 20,
  },
  error: {
    color: "#EF4444",
    fontSize: 13,
    marginBottom: 12,
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
    padding: 10,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: GREY,
    letterSpacing: 0.5,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: DARK,
    marginBottom: 16,
  },
  btn: {
    backgroundColor: PURPLE,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 4,
    marginBottom: 16,
    shadowColor: PURPLE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  linkRow: { alignItems: "center", paddingVertical: 4 },
  linkText: { fontSize: 14, color: GREY },
  linkAccent: { color: PURPLE, fontWeight: "700" },
});
