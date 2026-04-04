import { useEffect } from "react";
import { tokenStore } from "../lib/supabase";
import { api } from "../lib/api";
import { useAuthStore } from "../store/authStore";
import { disconnectSocket } from "../lib/socket";

export function useAuth() {
  const { token, user, isLoading, setAuth, clearAuth, setLoading } = useAuthStore();

  // Restore session from SecureStore on mount
  useEffect(() => {
    (async () => {
      setLoading(true);
      const stored = await tokenStore.get();
      if (stored) {
        try {
          const profile = await api.users.me();
          setAuth(stored, profile);
        } catch {
          // Token expired or invalid
          await tokenStore.remove();
          clearAuth();
        }
      } else {
        clearAuth();
      }
    })();
  }, []);

  async function signOut() {
    disconnectSocket();
    await tokenStore.remove();
    clearAuth();
  }

  return { token, user, isLoading, signOut };
}
