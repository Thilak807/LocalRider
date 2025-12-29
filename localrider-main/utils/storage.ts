import { Platform } from "react-native";

let SecureStore: any = null;
try {
  // require at runtime so bundlers on web don't try to include native module
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  SecureStore = require("expo-secure-store");
} catch (e) {
  SecureStore = null;
}

export async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === "web" || !SecureStore || !SecureStore.getItemAsync) {
    try {
      const v = localStorage.getItem(key);
      return v;
    } catch (e) {
      return null;
    }
  }

  try {
    return await SecureStore.getItemAsync(key);
  } catch (e) {
    return null;
  }
}

export async function setItem(key: string, value: string): Promise<void> {
  if (Platform.OS === "web" || !SecureStore || !SecureStore.setItemAsync) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // ignore
    }
    return;
  }

  try {
    await SecureStore.setItemAsync(key, value);
  } catch (e) {
    // ignore
  }
}

export async function removeItem(key: string): Promise<void> {
  if (Platform.OS === "web" || !SecureStore || !SecureStore.deleteItemAsync) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      // ignore
    }
    return;
  }

  try {
    await SecureStore.deleteItemAsync(key);
  } catch (e) {
    // ignore
  }
}

export default { getItem, setItem, removeItem };
