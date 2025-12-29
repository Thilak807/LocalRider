import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/stores/authStore";

export default function Verification() {
  const router = useRouter();
  const { setVerificationStatus } = useAuthStore();
  const [verificationStep, setVerificationStep] = useState(0);
  const spinAnim = new Animated.Value(0);

  useEffect(() => {
    // Animate spinner
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    ).start();

    // Simulate verification process
    setVerificationStatus("pending");

    const timeout1 = setTimeout(() => setVerificationStep(1), 2000);
    const timeout2 = setTimeout(() => setVerificationStep(2), 4000);
    const timeout3 = setTimeout(() => {
      setVerificationStatus("approved");
      setVerificationStep(3);
    }, 6000);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, []);

  const verificationSteps = [
    { name: "Documents", icon: "document" },
    { name: "License Check", icon: "checkmark-circle" },
    { name: "Background Verification", icon: "shield-checkmark" },
    { name: "Account Approved", icon: "star" },
  ];

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.headerSection}>
          <Text style={styles.step}>Step 8 of 9</Text>
          <Text style={styles.title}>Background Verification</Text>
          <Text style={styles.subtitle}>
            We're verifying your documents and information
          </Text>
        </View>

        {/* Verification Status */}
        <View style={styles.statusContainer}>
          {/* Spinner */}
          {verificationStep < 3 && (
            <Animated.View
              style={[
                styles.spinnerContainer,
                { transform: [{ rotate: spin }] },
              ]}
            >
              <Ionicons name="hourglass" size={48} color="#2d6a4f" />
            </Animated.View>
          )}

          {/* Success Icon */}
          {verificationStep === 3 && (
            <View style={styles.successContainer}>
              <Ionicons
                name="checkmark-circle"
                size={64}
                color="#2d6a4f"
              />
            </View>
          )}

          {/* Status Text */}
          <Text style={styles.statusText}>
            {verificationStep < 3 ? "Under Review" : "Account Approved!"}
          </Text>
          <Text style={styles.statusSubtext}>
            {verificationStep < 3
              ? "This usually takes 1-2 hours"
              : "You can now go online and start earning"}
          </Text>
        </View>

        {/* Verification Steps */}
        <View style={styles.stepsContainer}>
          {verificationSteps.map((step, index) => (
            <View key={step.name} style={styles.stepRow}>
              {/* Icon */}
              <View
                style={[
                  styles.stepIcon,
                  index <= verificationStep && styles.stepIconActive,
                ]}
              >
                <Ionicons
                  name={step.icon as any}
                  size={20}
                  color={
                    index <= verificationStep ? "#fff" : "#ccc"
                  }
                />
              </View>

              {/* Step Info */}
              <View style={styles.stepInfo}>
                <Text
                  style={[
                    styles.stepName,
                    index <= verificationStep && styles.stepNameActive,
                  ]}
                >
                  {step.name}
                </Text>
                <Text style={styles.stepTime}>
                  {index < verificationStep ? "Completed" : index === verificationStep ? "In progress..." : "Pending"}
                </Text>
              </View>

              {/* Checkmark */}
              {index < verificationStep && (
                <Ionicons name="checkmark" size={20} color="#2d6a4f" />
              )}
            </View>
          ))}
        </View>

        {/* Timeline Info */}
        <View style={styles.timelineBox}>
          <Ionicons name="time" size={20} color="#2d6a4f" />
          <View>
            <Text style={styles.timelineTitle}>Verification Timeline</Text>
            <Text style={styles.timelineText}>
              • Check documents: Usually 15-30 min{"\n"}
              • Verify background: Usually 30-60 min{"\n"}
              • Final approval: Usually 30 min
            </Text>
          </View>
        </View>

        {/* Continue Button (appears after approval) */}
        {verificationStep === 3 && (
          <TouchableOpacity
            style={styles.continueBtn}
            onPress={() => {
              router.replace("/(pages)/home");
            }}
          >
            <Text style={styles.continueBtnText}>Go to Home Screen</Text>
          </TouchableOpacity>
        )}

        {/* Pending Message */}
        {verificationStep < 3 && (
          <View style={styles.pendingBox}>
            <Text style={styles.pendingText}>
              Keep your phone nearby. We'll send you a notification once your account is approved.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f8f7" },
  container: { flex: 1, padding: 16 },
  headerSection: { marginBottom: 32 },
  step: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2d6a4f",
    marginBottom: 8,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#1f3b2f", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#4b6b54" },
  statusContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 32,
    alignItems: "center",
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#e4eee7",
  },
  spinnerContainer: { marginBottom: 16 },
  successContainer: { marginBottom: 16 },
  statusText: { fontSize: 20, fontWeight: "700", color: "#1f3b2f", marginBottom: 8 },
  statusSubtext: { fontSize: 14, color: "#4b6b54", textAlign: "center" },
  stepsContainer: { marginBottom: 28 },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
  },
  stepIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f0f4f2",
    justifyContent: "center",
    alignItems: "center",
  },
  stepIconActive: { backgroundColor: "#2d6a4f" },
  stepInfo: { flex: 1 },
  stepName: { fontSize: 14, fontWeight: "700", color: "#ccc", marginBottom: 2 },
  stepNameActive: { color: "#1f3b2f" },
  stepTime: { fontSize: 12, color: "#999" },
  timelineBox: {
    flexDirection: "row",
    backgroundColor: "#f0f4f2",
    borderRadius: 12,
    padding: 14,
    marginBottom: 28,
    gap: 12,
  },
  timelineTitle: { fontSize: 14, fontWeight: "700", color: "#1f3b2f", marginBottom: 4 },
  timelineText: { fontSize: 12, color: "#4b6b54", lineHeight: 18 },
  pendingBox: {
    backgroundColor: "#fff3cd",
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ffe4b5",
  },
  pendingText: { fontSize: 12, color: "#856404", textAlign: "center" },
  continueBtn: {
    backgroundColor: "#2d6a4f",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  continueBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
