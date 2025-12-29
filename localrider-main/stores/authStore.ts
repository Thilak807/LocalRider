import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface DriverProfile {
  phone: string;
  fullName: string;
  email: string;
  city: string;
  referralCode?: string;
  profilePhoto?: string;
  isProfileComplete: boolean;
}

export interface Documents {
  profilePhoto?: string;
  drivingLicense?: string;
  aadhaar?: string;
  pan?: string;
  rc?: string;
  insurance?: string;
  vehiclePhotos?: string[];
  isDocumentsComplete: boolean;
}

export interface BankAccount {
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  isBankComplete: boolean;
}

export interface Permissions {
  location: boolean;
  camera: boolean;
  storage: boolean;
  notifications: boolean;
  microphone: boolean;
}

export interface AuthState {
  // Auth state
  isAuthenticated: boolean;
  phone: string;
  otp: string;
  otpVerified: boolean;

  // Profile
  profile: DriverProfile | null;

  // Documents
  documents: Documents | null;

  // Bank
  bankAccount: BankAccount | null;

  // Permissions
  permissions: Permissions;

  // Verification
  verificationStatus: "pending" | "approved" | "rejected" | null;
  verificationStartTime: number | null;

  // Actions
  setPhone: (phone: string) => void;
  setOtp: (otp: string) => void;
  setOtpVerified: (verified: boolean) => void;
  setProfile: (profile: DriverProfile) => void;
  setDocuments: (documents: Documents) => void;
  setBankAccount: (bankAccount: BankAccount) => void;
  setPermissions: (permissions: Partial<Permissions>) => void;
  setVerificationStatus: (status: "pending" | "approved" | "rejected") => void;
  logout: () => void;
  persistState: () => Promise<void>;
  restoreState: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  phone: "",
  otp: "",
  otpVerified: false,
  profile: null,
  documents: null,
  bankAccount: null,
  permissions: {
    location: false,
    camera: false,
    storage: false,
    notifications: false,
    microphone: false,
  },
  verificationStatus: null,
  verificationStartTime: null,

  setPhone: (phone) => set({ phone }),
  setOtp: (otp) => set({ otp }),
  setOtpVerified: (verified) => set({ otpVerified: verified }),

  setProfile: (profile) =>
    set({
      profile: { ...profile, isProfileComplete: true },
      isAuthenticated: true,
    }),

  setDocuments: (documents) =>
    set({ documents: { ...documents, isDocumentsComplete: true } }),

  setBankAccount: (bankAccount) =>
    set({ bankAccount: { ...bankAccount, isBankComplete: true } }),

  setPermissions: (perms) =>
    set((state) => ({
      permissions: { ...state.permissions, ...perms },
    })),

  setVerificationStatus: (status) =>
    set({
      verificationStatus: status,
      verificationStartTime: status === "pending" ? Date.now() : null,
    }),

  logout: () =>
    set({
      isAuthenticated: false,
      phone: "",
      otp: "",
      otpVerified: false,
      profile: null,
      documents: null,
      bankAccount: null,
      permissions: {
        location: false,
        camera: false,
        storage: false,
        notifications: false,
        microphone: false,
      },
      verificationStatus: null,
      verificationStartTime: null,
    }),

  persistState: async () => {
    try {
      const state = useAuthStore.getState();
      await AsyncStorage.setItem(
        "authState",
        JSON.stringify({
          isAuthenticated: state.isAuthenticated,
          phone: state.phone,
          profile: state.profile,
          documents: state.documents,
          bankAccount: state.bankAccount,
          permissions: state.permissions,
          verificationStatus: state.verificationStatus,
        })
      );
    } catch (error) {
      console.error("Failed to persist auth state:", error);
    }
  },

  restoreState: async () => {
    try {
      const saved = await AsyncStorage.getItem("authState");
      if (saved) {
        const state = JSON.parse(saved);
        set(state);
      }
    } catch (error) {
      console.error("Failed to restore auth state:", error);
    }
  },
}));
