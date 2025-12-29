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

const countryCodes = [
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "USA", flag: "🇺🇸" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+1", country: "Canada", flag: "🇨🇦" },
];

export default function RegisterPhone() {
  const router = useRouter();
  const { setPhone } = useAuthStore();
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showCountries, setShowCountries] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert("Invalid Phone", "Please enter a valid phone number");
      return;
    }

    setLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setLoading(false);
      setPhone(`${selectedCountry.code}${phoneNumber}`);
      router.push("/(auth)/verifyOtp");
    }, 1500);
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
          <Text style={styles.step}>Step 2 of 9</Text>
          <Text style={styles.title}>Enter Your Mobile Number</Text>
          <Text style={styles.subtitle}>
            We'll send you an OTP to verify your account
          </Text>
        </View>

        {/* Country & Phone Input */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Mobile Number</Text>

          <View style={styles.phoneContainer}>
            {/* Country Selector */}
            <TouchableOpacity
              style={styles.countrySelector}
              onPress={() => setShowCountries(!showCountries)}
            >
              <Text style={styles.flag}>{selectedCountry.flag}</Text>
              <Text style={styles.countryCode}>{selectedCountry.code}</Text>
              <Ionicons
                name={showCountries ? "chevron-up" : "chevron-down"}
                size={18}
                color="#2d6a4f"
              />
            </TouchableOpacity>

            {/* Phone Input */}
            <TextInput
              style={styles.phoneInput}
              placeholder="10-digit number"
              placeholderTextColor="#aaa"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              maxLength={15}
            />
          </View>

          {/* Country Dropdown */}
          {showCountries && (
            <View style={styles.countryDropdown}>
              {countryCodes.map((country) => (
                <TouchableOpacity
                  key={country.code}
                  style={styles.countryOption}
                  onPress={() => {
                    setSelectedCountry(country);
                    setShowCountries(false);
                  }}
                >
                  <Text style={styles.countryOptionText}>
                    {country.flag} {country.country} {country.code}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color="#2d6a4f" />
          <Text style={styles.infoText}>
            This number will be used for ride requests and customer
            communication
          </Text>
        </View>

        {/* Next Button */}
        <TouchableOpacity
          style={[styles.nextBtn, !phoneNumber && styles.nextBtnDisabled]}
          onPress={handleNext}
          disabled={loading || !phoneNumber}
        >
          <Text style={styles.nextBtnText}>
            {loading ? "Sending OTP..." : "Send OTP"}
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
  inputSection: { marginBottom: 24 },
  label: { fontSize: 14, fontWeight: "600", color: "#4b6b54", marginBottom: 10 },
  phoneContainer: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e4eee7",
    paddingHorizontal: 10,
    overflow: "hidden",
  },
  countrySelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRightWidth: 1,
    borderRightColor: "#e4eee7",
  },
  flag: { fontSize: 20 },
  countryCode: { fontWeight: "600", color: "#1f3b2f", fontSize: 14 },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    color: "#1f3b2f",
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  countryDropdown: {
    marginTop: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e4eee7",
    overflow: "hidden",
  },
  countryOption: { padding: 14, borderBottomWidth: 1, borderBottomColor: "#e4eee7" },
  countryOptionText: { fontSize: 14, color: "#1f3b2f", fontWeight: "500" },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#f0f4f2",
    borderRadius: 10,
    padding: 12,
    marginBottom: 28,
    gap: 10,
  },
  infoText: { flex: 1, fontSize: 12, color: "#4b6b54", lineHeight: 18 },
  nextBtn: {
    backgroundColor: "#2d6a4f",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
  },
  nextBtnDisabled: { opacity: 0.5 },
  nextBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
