import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Switch, Alert, Animated, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useRef, useEffect } from "react";

export default function DriverSettings() {
  const [language, setLanguage] = useState("English");
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [locationTracking, setLocationTracking] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);

  const slideAnim = useRef(new Animated.Value(-100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const languages = ["English", "Hindi", "Kannada", "Tamil"];

  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang);
    Alert.alert("✓ Success", `Language changed to ${lang}`);
  };

  const SettingItem = ({
    icon,
    label,
    value,
    onPress,
    isToggle = false,
    toggleValue = false,
    onToggle,
    color = "#00A651",
  }: any) => (
    <Pressable
      style={({ pressed }) => [
        styles.settingItem,
        pressed && { backgroundColor: "#f5f5f5" },
      ]}
      onPress={onPress}
      disabled={isToggle}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.iconBox, { backgroundColor: color + "15" }]}>
          <Ionicons name={icon} size={22} color={color} />
        </View>
        <View>
          <Text style={styles.settingLabel}>{label}</Text>
          {value && <Text style={styles.settingValue}>{value}</Text>}
        </View>
      </View>
      {isToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: "#ddd", true: color + "40" }}
          thumbColor={toggleValue ? color : "#f4f4f4"}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      )}
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Settings</Text>
            <Text style={styles.headerSubtitle}>Customize your experience</Text>
          </View>
          <View style={styles.headerIcon}>
            <Ionicons name="settings" size={28} color="#00A651" />
          </View>
        </View>

        {/* App Preferences */}
        <Animated.View
          style={[
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Preferences</Text>

            <SettingItem
              icon="globe"
              label="Language"
              value={language}
              onPress={() => {}}
              color="#00A651"
            />
          </View>

          {/* Language Selection */}
          <View style={styles.optionsContainer}>
            {languages.map((lang) => (
              <Pressable
                key={lang}
                style={({ pressed }) => [
                  styles.optionButton,
                  language === lang && styles.optionButtonActive,
                  pressed && { opacity: 0.8 },
                ]}
                onPress={() => handleLanguageSelect(lang)}
              >
                <Text
                  style={[
                    styles.optionButtonText,
                    language === lang && styles.optionButtonTextActive,
                  ]}
                >
                  {lang}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Notifications & Sounds */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notifications & Sounds</Text>

            <SettingItem
              icon="notifications"
              label="Ride Notifications"
              isToggle={true}
              toggleValue={notifications}
              onToggle={setNotifications}
              color="#2196f3"
            />

            <SettingItem
              icon="volume-high"
              label="Sound Effects"
              isToggle={true}
              toggleValue={soundEnabled}
              onToggle={setSoundEnabled}
              color="#ff9800"
            />

            <SettingItem
              icon="phone-portrait"
              label="Vibration"
              isToggle={true}
              toggleValue={vibrationEnabled}
              onToggle={setVibrationEnabled}
              color="#9c27b0"
            />
          </View>

          {/* Navigation & Location */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Navigation & Location</Text>

            <SettingItem
              icon="navigate"
              label="Navigation App"
              value="Google Maps"
              onPress={() => Alert.alert("📍 Navigation", "Google Maps is selected")}
              color="#4caf50"
            />

            <SettingItem
              icon="location"
              label="Location Tracking"
              isToggle={true}
              toggleValue={locationTracking}
              onToggle={setLocationTracking}
              color="#f44336"
            />
          </View>

          {/* Display & Accessibility */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Display & Accessibility</Text>

            <SettingItem
              icon="moon"
              label="Dark Mode"
              isToggle={true}
              toggleValue={darkMode}
              onToggle={setDarkMode}
              color="#424242"
            />

            <SettingItem
              icon="wifi-off"
              label="Offline Mode"
              isToggle={true}
              toggleValue={offlineMode}
              onToggle={setOfflineMode}
              color="#757575"
            />
          </View>

          {/* Data & Privacy */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Data & Privacy</Text>

            <SettingItem
              icon="shield"
              label="Privacy Policy"
              onPress={() => Alert.alert("🔒 Privacy", "Opening privacy policy...")}
              color="#00A651"
            />

            <SettingItem
              icon="document-text"
              label="Terms & Conditions"
              onPress={() => Alert.alert("📋 Terms", "Opening terms and conditions...")}
              color="#1976d2"
            />

            <SettingItem
              icon="trash"
              label="Clear Cache"
              onPress={() => Alert.alert("✓ Success", "Cache cleared successfully")}
              color="#d32f2f"
            />
          </View>

          {/* About */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>

            <View style={styles.aboutItem}>
              <View style={styles.aboutIconBox}>
                <Ionicons name="information-circle" size={24} color="#00A651" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.aboutLabel}>App Version</Text>
                <Text style={styles.aboutValue}>1.0.0</Text>
              </View>
            </View>

            <View style={styles.aboutItem}>
              <View style={styles.aboutIconBox}>
                <Ionicons name="build" size={24} color="#00A651" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.aboutLabel}>Build Number</Text>
                <Text style={styles.aboutValue}>2024.12.27</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Pressable
              style={({ pressed }) => [
                styles.actionBtn,
                styles.actionBtnPrimary,
                pressed && { transform: [{ scale: 0.97 }] },
              ]}
            >
              <Ionicons name="help-circle" size={20} color="#fff" />
              <Text style={styles.actionBtnText}>Help & Support</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.actionBtn,
                styles.actionBtnDanger,
                pressed && { transform: [{ scale: 0.97 }] },
              ]}
            >
              <Ionicons name="log-out" size={20} color="#fff" />
              <Text style={styles.actionBtnText}>Logout</Text>
            </Pressable>
          </View>
        </Animated.View>

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f8f7" },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  headerTitle: { fontWeight: "900", fontSize: 28, color: "#1f3b2f" },
  headerSubtitle: { fontSize: 13, color: "#999", marginTop: 4 },
  headerIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
  },
  section: { paddingHorizontal: 16, marginTop: 20, marginBottom: 12 },
  sectionTitle: {
    fontWeight: "800",
    fontSize: 14,
    color: "#1f3b2f",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.7,
  },
  settingItem: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  settingLeft: { flexDirection: "row", alignItems: "center", gap: 14, flex: 1 },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  settingLabel: { fontWeight: "700", fontSize: 15, color: "#1f3b2f" },
  settingValue: { fontSize: 12, color: "#999", marginTop: 4, fontWeight: "500" },
  optionsContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 20,
    flexWrap: "wrap",
  },
  optionButton: {
    flex: 1,
    minWidth: "45%",
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#e4eee7",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  optionButtonActive: {
    backgroundColor: "#00A651",
    borderColor: "#00A651",
  },
  optionButtonText: { fontWeight: "700", fontSize: 13, color: "#1f3b2f" },
  optionButtonTextActive: { color: "#fff" },
  aboutItem: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  aboutIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
  },
  aboutLabel: { fontWeight: "700", fontSize: 14, color: "#1f3b2f" },
  aboutValue: { fontSize: 12, color: "#999", marginTop: 3, fontWeight: "500" },
  actionButtons: { paddingHorizontal: 16, marginTop: 20, gap: 12 },
  actionBtn: {
    flexDirection: "row",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionBtnPrimary: {
    backgroundColor: "#00A651",
    shadowColor: "#00A651",
    shadowOpacity: 0.3,
  },
  actionBtnDanger: {
    backgroundColor: "#d32f2f",
    shadowColor: "#d32f2f",
    shadowOpacity: 0.25,
  },
  actionBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  spacer: { height: 20 },
});
