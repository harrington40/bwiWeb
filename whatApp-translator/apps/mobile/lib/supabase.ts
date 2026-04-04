/**
 * Token storage: SecureStore on native, localStorage on web.
 * The JWT is issued by our own backend — never stored in plaintext.
 */
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "auth_token";

const webStore = {
  get: (): Promise<string | null> =>
    Promise.resolve(localStorage.getItem(TOKEN_KEY)),
  set: (token: string): Promise<void> => {
    localStorage.setItem(TOKEN_KEY, token);
    return Promise.resolve();
  },
  remove: (): Promise<void> => {
    localStorage.removeItem(TOKEN_KEY);
    return Promise.resolve();
  },
};

const nativeStore = {
  get: (): Promise<string | null> => SecureStore.getItemAsync(TOKEN_KEY),
  set: (token: string): Promise<void> => SecureStore.setItemAsync(TOKEN_KEY, token),
  remove: (): Promise<void> => SecureStore.deleteItemAsync(TOKEN_KEY),
};

export const tokenStore = Platform.OS === "web" ? webStore : nativeStore;
