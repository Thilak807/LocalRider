import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";


const permissionsList = [
  { key: "location", name: "Location", description: "Allow all the time for real-time ride tracking", icon: "location" },
  { key: "camera", name: "Camera", description: "For documents & profile photo verification", icon: "camera" },
  { key: "storage", name: "Storage", description: "Upload documents and photos", icon: "document" },
  { key: "notifications", name: "Notifications", description: "Ride alerts and important updates", icon: "notifications" },
  { key: "microphone", name: "Microphone", description: "Support calls and passenger communication", icon: "mic" },
];

export default function Permissions() {
  const router = useRouter();
  const [permissions, setPermissions] = useState({
    location: false,
    camera: false,
    storage: false,
    notifications: false,
    microphone: false,
  });

  const togglePermission = (key: string) => {
    setPermissions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allGranted = Object.values(permissions).every((p) => p === true);

  const handleContinue = () => {
    router.push("/(auth)/profileSetup");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stepLabel}>Step 4 of 9</Text>
        <Text style={styles.title}>Enable Permissions</Text>
        <Text style={styles.subtitle}>These permissions are required for the app to work</Text>
      </View>

      {permissionsList.map((perm) => (
        <TouchableOpacity
          key={perm.key}
          style={[styles.permissionCard, permissions[perm.key as keyof typeof permissions] && styles.permissionCardGranted]}
          onPress={() => togglePermission(perm.key)}
        >
          <View style={[styles.iconContainer, permissions[perm.key as keyof typeof permissions] && styles.iconContainerGranted]}>
            <Ionicons name={perm.icon as any} size={28} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.permissionName}>{perm.name}</Text>
            <Text style={styles.permissionDesc}>{perm.description}</Text>
          </View>
          {permissions[perm.key as keyof typeof permissions] && <Ionicons name="checkmark-circle" size={24} color="#2d6a4f" />}
        </TouchableOpacity>
      ))}

      <View style={styles.warningBox}>
        <Ionicons name="warning" size={20} color="#d4511e" />
        <Text style={styles.warningText}>App will not work without these permissions. You can enable them anytime in settings.</Text>
      </View>

      <TouchableOpacity
        style={[styles.continueBtn, !allGranted && styles.continueBtnDisabled]}
        onPress={handleContinue}
        disabled={!allGranted}
      >
        <Text style={styles.continueBtnText}>Continue</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f8f7",
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    marginBottom: 24,
  },
  stepLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4b6b54",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1f3b2f",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#4b6b54",
  },
  permissionCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e4eee7",
  },
  permissionCardGranted: {
    borderColor: "#d1fae5",
    backgroundColor: "#f0fdf4",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#2d6a4f",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  iconContainerGranted: {
    backgroundColor: "#10b981",
  },
  permissionName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1f3b2f",
    marginBottom: 4,
  },
  permissionDesc: {
    fontSize: 12,
    color: "#4b6b54",
  },
  warningBox: {
    backgroundColor: "#fef3c7",
    borderRadius: 10,
    padding: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    marginTop: 12,
    gap: 10,
  },
  warningText: {
    color: "#92400e",
    fontSize: 13,
    fontWeight: "500",
    flex: 1,
  },
  continueBtn: {
    backgroundColor: "#2d6a4f",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  continueBtnDisabled: {
    backgroundColor: "#cccccc",
  },
  continueBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
