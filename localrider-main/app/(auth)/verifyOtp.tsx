import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/stores/authStore";

export default function VerifyOtp() {
  const router = useRouter();
  const { phone, setOtpVerified } = useAuthStore();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleVerify = async () => {
    if (!otp || otp.length < 4) {
      Alert.alert("Invalid OTP", "Please enter a valid OTP");
      return;
    }

    setLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setLoading(false);
      setOtpVerified(true);
      router.push("/(auth)/profileSetup");
    }, 1500);
  };

  const handleResend = () => {
    setResendTimer(60);
    setCanResend(false);
    setOtp("");
    // Resend OTP logic here
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#1f3b2f" />
        </TouchableOpacity>

        <View style={styles.headerSection}>
          <Text style={styles.step}>Step 3 of 9</Text>
          <Text style={styles.title}>Enter OTP</Text>
          <Text style={styles.subtitle}>
            We've sent a 4-digit code to {phone}
          </Text>
        </View>

        {/* OTP Input */}
        <View style={styles.otpSection}>
          <Text style={styles.label}>One-Time Password</Text>
          <TextInput
            style={styles.otpInput}
            placeholder="0000"
            placeholderTextColor="#ccc"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
          />
        </View>

        {/* Resend Section */}
        <View style={styles.resendSection}>
          <Text style={styles.resendLabel}>Didn't receive OTP?</Text>
          {canResend ? (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendLink}>Resend OTP</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.resendTimer}>Resend in {resendTimer}s</Text>
          )}
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color="#2d6a4f" />
          <Text style={styles.infoText}>
            OTP is valid for 10 minutes. Check spam folder if not received.
          </Text>
        </View>

        {/* Verify Button */}
        <TouchableOpacity
          style={[styles.verifyBtn, !otp && styles.verifyBtnDisabled]}
          onPress={handleVerify}
          disabled={loading || !otp}
        >
          <Text style={styles.verifyBtnText}>
            {loading ? "Verifying..." : "Verify & Continue"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f8f7" },
  container: { flex: 1, padding: 16 },
  backBtn: { marginBottom: 20 },
  headerSection: { marginBottom: 32 },
  step: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2d6a4f",
    marginBottom: 8,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#1f3b2f", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#4b6b54" },
  otpSection: { marginBottom: 28 },
  label: { fontSize: 14, fontWeight: "600", color: "#4b6b54", marginBottom: 10 },
  otpInput: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e4eee7",
    padding: 16,
    fontSize: 28,
    fontWeight: "600",
    letterSpacing: 8,
    color: "#1f3b2f",
    textAlign: "center",
  },
  resendSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
    paddingHorizontal: 4,
  },
  resendLabel: { fontSize: 14, color: "#4b6b54" },
  resendLink: { fontSize: 14, fontWeight: "700", color: "#2d6a4f" },
  resendTimer: { fontSize: 14, color: "#999", fontWeight: "600" },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#f0f4f2",
    borderRadius: 10,
    padding: 12,
    marginBottom: 28,
    gap: 10,
  },
  infoText: { flex: 1, fontSize: 12, color: "#4b6b54", lineHeight: 18 },
  verifyBtn: {
    backgroundColor: "#2d6a4f",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
  },
  verifyBtnDisabled: { opacity: 0.5 },
  verifyBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
