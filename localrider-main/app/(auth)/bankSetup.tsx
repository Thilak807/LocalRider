import React, { useState } from "react";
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

export default function BankSetup() {
  const router = useRouter();
  const { setBankAccount } = useAuthStore();
  const [accountHolder, setAccountHolder] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifscCode, setIfscCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!accountHolder || !bankName || !accountNumber || !ifscCode) {
      Alert.alert("Required Fields", "Please fill all bank details");
      return;
    }

    if (accountNumber.length < 10) {
      Alert.alert("Invalid Account", "Account number must be at least 10 digits");
      return;
    }

    if (ifscCode.length !== 11) {
      Alert.alert("Invalid IFSC", "IFSC code must be 11 characters");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setBankAccount({
        accountHolder,
        bankName,
        accountNumber,
        ifscCode,
        isBankComplete: true,
      });
      router.push("/(auth)/verification");
    }, 1000);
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
          <Text style={styles.step}>Step 7 of 9</Text>
          <Text style={styles.title}>Bank Account Setup</Text>
          <Text style={styles.subtitle}>
            For receiving weekly payouts
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formSection}>
          {/* Account Holder */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Account Holder Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Name as per bank records"
              placeholderTextColor="#aaa"
              value={accountHolder}
              onChangeText={setAccountHolder}
            />
          </View>

          {/* Bank Name */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Bank Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., HDFC Bank, SBI"
              placeholderTextColor="#aaa"
              value={bankName}
              onChangeText={setBankName}
            />
          </View>

          {/* Account Number */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Account Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter account number"
              placeholderTextColor="#aaa"
              keyboardType="number-pad"
              value={accountNumber}
              onChangeText={setAccountNumber}
            />
          </View>

          {/* IFSC Code */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>IFSC Code *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., HDFC0000123"
              placeholderTextColor="#aaa"
              value={ifscCode}
              onChangeText={setIfscCode}
              maxLength={11}
            />
          </View>
        </View>

        {/* Info Boxes */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color="#2d6a4f" />
          <Text style={styles.infoText}>
            This information will be used for weekly payouts of your earnings
          </Text>
        </View>

        <View style={[styles.infoBox, styles.securityBox]}>
          <Ionicons name="shield-checkmark" size={20} color="#2d6a4f" />
          <Text style={styles.infoText}>
            Your bank details are encrypted and secure
          </Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[styles.continueBtn, (!accountHolder || !bankName || !accountNumber || !ifscCode) && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={loading || !accountHolder || !bankName || !accountNumber || !ifscCode}
        >
          <Text style={styles.continueBtnText}>
            {loading ? "Setting Up..." : "Continue to Verification"}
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
  headerSection: { marginBottom: 28 },
  step: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2d6a4f",
    marginBottom: 8,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#1f3b2f", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#4b6b54" },
  formSection: { marginBottom: 24 },
  formGroup: { marginBottom: 20 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4b6b54",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e4eee7",
    padding: 12,
    fontSize: 16,
    color: "#1f3b2f",
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#f0f4f2",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    gap: 10,
  },
  securityBox: { marginBottom: 28 },
  infoText: { flex: 1, fontSize: 12, color: "#4b6b54", lineHeight: 18 },
  continueBtn: {
    backgroundColor: "#2d6a4f",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
  },
  continueBtnDisabled: { opacity: 0.5 },
  continueBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
