import { create } from "zustand";
import { UserProfileDTO } from "../types";

interface AuthState {
  token: string | null;
  user: UserProfileDTO | null;
  isLoading: boolean;

  setAuth: (token: string, user: UserProfileDTO) => void;
  clearAuth: () => void;
  setLoading: (v: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isLoading: true,

  setAuth: (token, user) => set({ token, user, isLoading: false }),
  clearAuth: () => set({ token: null, user: null, isLoading: false }),
  setLoading: (v) => set({ isLoading: v }),
}));
