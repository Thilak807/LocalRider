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

export default function ProfileSetup() {
  const router = useRouter();
  const { phone, setProfile } = useAuthStore();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!fullName || !email || !city) {
      Alert.alert("Required Fields", "Please fill all required fields");
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("Invalid Email", "Please enter a valid email address");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setProfile({
        phone,
        fullName,
        email,
        city,
        referralCode,
        isProfileComplete: true,
      });
      router.push("/(auth)/bankSetup");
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
          <Text style={styles.step}>Step 5 of 9</Text>
          <Text style={styles.title}>Complete Your Profile</Text>
          <Text style={styles.subtitle}>
            Help us verify your information
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formSection}>
          {/* Full Name */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#aaa"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          {/* Email */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Email Address *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#aaa"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* City */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>City *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your city"
              placeholderTextColor="#aaa"
              value={city}
              onChangeText={setCity}
            />
          </View>

          {/* Referral Code */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Referral Code (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter referral code if you have one"
              placeholderTextColor="#aaa"
              value={referralCode}
              onChangeText={setReferralCode}
            />
          </View>
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color="#2d6a4f" />
          <Text style={styles.infoText}>
            All information must match your documents for verification
          </Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[styles.continueBtn, (!fullName || !email || !city) && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={loading || !fullName || !email || !city}
        >
          <Text style={styles.continueBtnText}>
            {loading ? "Saving..." : "Continue to Documents"}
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
    marginBottom: 28,
    gap: 10,
  },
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
