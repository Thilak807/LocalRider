import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput, Alert, Animated, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useRef } from "react";

export default function DriverProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Rajesh Kumar");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [vehicle, setVehicle] = useState("Tata Ace - KA01AB1234");
  const [rating, setRating] = useState("4.8");
  const [trips, setTrips] = useState("245");

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1.05,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSave = () => {
    setIsEditing(false);
    Alert.alert("✓ Success", "Profile updated successfully");
  };

  const EditButton = () => (
    <Pressable
      onPress={() => setIsEditing(!isEditing)}
      style={({ pressed }) => [
        styles.editBtn,
        pressed && { transform: [{ scale: 0.95 }] },
      ]}
    >
      <Ionicons name={isEditing ? "checkmark" : "pencil"} size={22} color="#fff" />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Gradient */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Text style={styles.headerTitle}>Profile</Text>
          <EditButton />
        </Animated.View>

        {/* Profile Photo with Animation */}
        <Animated.View
          style={[
            styles.photoSection,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.photoPlaceholder}>
            <Ionicons name="person" size={60} color="#fff" />
          </View>
          {isEditing && (
            <Pressable
              style={({ pressed }) => [
                styles.changePhotoBtn,
                pressed && { transform: [{ scale: 0.95 }] },
              ]}
            >
              <Ionicons name="camera" size={20} color="#fff" />
              <Text style={styles.changePhotoBtnText}>Change Photo</Text>
            </Pressable>
          )}
        </Animated.View>

        {/* Stats Cards with Shadow */}
        <View style={styles.statsRow}>
          <Animated.View
            style={[
              styles.statCard,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: Animated.divide(fadeAnim, 2),
                  },
                ],
              },
            ]}
          >
            <View style={styles.statIcon}>
              <Ionicons name="star" size={24} color="#ffc107" />
            </View>
            <Text style={styles.statLabel}>Rating</Text>
            <Text style={styles.statValue}>{rating}</Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.statCard,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: Animated.divide(fadeAnim, 2),
                  },
                ],
              },
            ]}
          >
            <View style={styles.statIcon}>
              <Ionicons name="car" size={24} color="#00A651" />
            </View>
            <Text style={styles.statLabel}>Trips</Text>
            <Text style={styles.statValue}>{trips}</Text>
          </Animated.View>
        </View>

        {/* Personal Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Details</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full Name</Text>
            <View
              style={[
                styles.inputContainer,
                isEditing && styles.inputContainerActive,
              ]}
            >
              <Ionicons
                name="person-circle"
                size={20}
                color={isEditing ? "#00A651" : "#999"}
              />
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                editable={isEditing}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <View
              style={[
                styles.inputContainer,
                isEditing && styles.inputContainerActive,
              ]}
            >
              <Ionicons
                name="call"
                size={20}
                color={isEditing ? "#00A651" : "#999"}
              />
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                editable={isEditing}
                placeholderTextColor="#999"
              />
            </View>
          </View>
        </View>

        {/* Vehicle Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Details</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Vehicle Number</Text>
            <View
              style={[
                styles.inputContainer,
                isEditing && styles.inputContainerActive,
              ]}
            >
              <Ionicons
                name="car"
                size={20}
                color={isEditing ? "#00A651" : "#999"}
              />
              <TextInput
                style={styles.input}
                value={vehicle}
                onChangeText={setVehicle}
                editable={isEditing}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.vehicleInfo}>
            <View style={styles.infoRow}>
              <View style={styles.infoIconBox}>
                <Ionicons name="car" size={18} color="#00A651" />
              </View>
              <Text style={styles.infoText}>Tata Ace (Commercial)</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoIconBox}>
                <Ionicons name="checkmark-circle" size={18} color="#4caf50" />
              </View>
              <Text style={styles.infoText}>Documents Verified</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoIconBox}>
                <Ionicons name="shield" size={18} color="#2196f3" />
              </View>
              <Text style={styles.infoText}>Insurance Active</Text>
            </View>
          </View>
        </View>

        {isEditing && (
          <Pressable
            style={({ pressed }) => [
              styles.saveBtn,
              pressed && { transform: [{ scale: 0.98 }] },
            ]}
            onPress={handleSave}
          >
            <Ionicons name="checkmark" size={20} color="#fff" />
            <Text style={styles.saveBtnText}>Save Changes</Text>
          </Pressable>
        )}

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f8f7" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  headerTitle: { fontWeight: "900", fontSize: 28, color: "#1f3b2f" },
  editBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#00A651",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  photoSection: { alignItems: "center", paddingVertical: 28 },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "linear-gradient(135deg, #00A651, #1f3b2f)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 4,
    borderColor: "#fff",
  },
  changePhotoBtn: {
    flexDirection: "row",
    backgroundColor: "#00A651",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    alignItems: "center",
    gap: 8,
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  changePhotoBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 6,
    fontWeight: "600",
  },
  statValue: { fontSize: 20, fontWeight: "800", color: "#1f3b2f" },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: {
    fontWeight: "800",
    fontSize: 16,
    color: "#1f3b2f",
    marginBottom: 14,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  fieldGroup: { marginBottom: 16 },
  label: { fontSize: 13, color: "#666", fontWeight: "700", marginBottom: 8 },
  inputContainer: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#e4eee7",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  inputContainerActive: {
    borderColor: "#00A651",
    borderWidth: 2,
    backgroundColor: "#f9fdfb",
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#1f3b2f",
    fontWeight: "500",
  },
  vehicleInfo: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: "#e4eee7",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  infoIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
  },
  infoText: { color: "#4b6b54", fontWeight: "600", fontSize: 14, flex: 1 },
  saveBtn: {
    marginHorizontal: 16,
    backgroundColor: "#00A651",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  saveBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  spacer: { height: 20 },
});
