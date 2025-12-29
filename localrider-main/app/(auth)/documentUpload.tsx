import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/stores/authStore";

const documentTypes = [
  {
    category: "Personal Documents",
    documents: [
      {
        id: "profilePhoto",
        name: "Profile Photo",
        description: "Live selfie for verification",
      },
      {
        id: "drivingLicense",
        name: "Driving License",
        description: "Clear photo of your DL",
      },
      {
        id: "aadhaar",
        name: "Aadhaar / National ID",
        description: "ID proof for background check",
      },
    ],
  },
  {
    category: "Vehicle Documents",
    documents: [
      {
        id: "rc",
        name: "RC (Registration Certificate)",
        description: "Vehicle registration document",
      },
      {
        id: "insurance",
        name: "Insurance Certificate",
        description: "Valid insurance document",
      },
      {
        id: "vehiclePhotos",
        name: "Vehicle Photos",
        description: "Front, side, and interior photos",
      },
    ],
  },
];

export default function DocumentUpload() {
  const router = useRouter();
  const { setDocuments } = useAuthStore();
  const [uploadedDocs, setUploadedDocs] = useState({
    profilePhoto: false,
    drivingLicense: false,
    aadhaar: false,
    rc: false,
    insurance: false,
    vehiclePhotos: false,
  });
  const [uploading, setUploading] = useState<string | null>(null);
  const [autoUploadStarted, setAutoUploadStarted] = useState(false);

  // Auto-upload all documents after 2 seconds
  useEffect(() => {
    if (!autoUploadStarted) {
      const timer = setTimeout(() => {
        setAutoUploadStarted(true);
        // Simulate uploading each document
        Object.keys(uploadedDocs).forEach((docId, index) => {
          setTimeout(() => {
            setUploading(docId);
            setTimeout(() => {
              setUploadedDocs((prev) => ({
                ...prev,
                [docId]: true,
              }));
              setUploading(null);
            }, 800);
          }, index * 300);
        });
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [autoUploadStarted, uploadedDocs]);

  const allDocsUploaded = Object.values(uploadedDocs).every((v) => v);

  const handleContinue = async () => {
    if (!allDocsUploaded) {
      Alert.alert(
        "Documents Uploading",
        "Please wait for all documents to upload"
      );
      return;
    }

    setDocuments({
      profilePhoto: uploadedDocs.profilePhoto ? "uploaded" : "",
      drivingLicense: uploadedDocs.drivingLicense ? "uploaded" : "",
      aadhaar: uploadedDocs.aadhaar ? "uploaded" : "",
      rc: uploadedDocs.rc ? "uploaded" : "",
      insurance: uploadedDocs.insurance ? "uploaded" : "",
      vehiclePhotos: uploadedDocs.vehiclePhotos ? ["uploaded"] : [],
      isDocumentsComplete: true,
    });
    router.push("/(auth)/bankSetup");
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
          <Text style={styles.step}>Step 6 of 9</Text>
          <Text style={styles.title}>Upload Documents</Text>
          <Text style={styles.subtitle}>
            Uploading documents automatically (demo)
          </Text>
        </View>

        {/* Document Categories */}
        {documentTypes.map((category) => (
          <View key={category.category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category.category}</Text>

            {category.documents.map((doc) => (
              <View key={doc.id} style={styles.documentCard}>
                <View style={styles.docLeft}>
                  <View
                    style={[
                      styles.docIcon,
                      uploadedDocs[doc.id as keyof typeof uploadedDocs] &&
                        styles.docIconUploaded,
                      uploading === doc.id && styles.docIconUploading,
                    ]}
                  >
                    {uploading === doc.id ? (
                      <Text style={{ fontSize: 20 }}>⏳</Text>
                    ) : uploadedDocs[doc.id as keyof typeof uploadedDocs] ? (
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color="#fff"
                      />
                    ) : (
                      <Ionicons
                        name="document-outline"
                        size={24}
                        color="#2d6a4f"
                      />
                    )}
                  </View>
                  <View>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docDesc}>{doc.description}</Text>
                  </View>
                </View>

                <View>
                  {uploading === doc.id ? (
                    <Text style={styles.uploadingLabel}>Uploading...</Text>
                  ) : uploadedDocs[doc.id as keyof typeof uploadedDocs] ? (
                    <Text style={styles.uploadedLabel}>Uploaded</Text>
                  ) : (
                    <Text style={styles.pendingLabel}>Pending</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        ))}

        {/* Progress */}
        <View style={styles.progressSection}>
          <Text style={styles.progressLabel}>
            Documents uploaded:{" "}
            <Text style={styles.progressValue}>
              {Object.values(uploadedDocs).filter((v) => v).length}/6
            </Text>
          </Text>
          <View style={styles.progressBar}>
            <View
              style={{
                ...styles.progressFill,
                width: `${
                  (Object.values(uploadedDocs).filter((v) => v).length / 6) *
                  100
                }%`,
              }}
            />
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoBox}>
          <Ionicons name="information-circle" size={20} color="#2d6a4f" />
          <Text style={styles.infoText}>
            This is a demo. Documents will automatically upload for testing purposes.
          </Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[styles.continueBtn, !allDocsUploaded && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={!allDocsUploaded}
        >
          <Text style={styles.continueBtnText}>
            {allDocsUploaded ? "Continue to Bank Setup" : "Uploading Documents..."}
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
  headerSection: { marginBottom: 24 },
  step: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2d6a4f",
    marginBottom: 8,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#1f3b2f", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#4b6b54" },
  categorySection: { marginBottom: 24 },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1f3b2f",
    marginBottom: 12,
  },
  documentCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e4eee7",
  },
  docLeft: { flexDirection: "row", alignItems: "center", flex: 1, gap: 12 },
  docIcon: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#f0f4f2",
    justifyContent: "center",
    alignItems: "center",
  },
  docIconUploaded: { backgroundColor: "#2d6a4f" },
  docIconUploading: { backgroundColor: "#fff3cd" },
  docName: { fontSize: 14, fontWeight: "700", color: "#1f3b2f", marginBottom: 2 },
  docDesc: { fontSize: 12, color: "#4b6b54" },
  uploadedLabel: { fontSize: 12, fontWeight: "700", color: "#2d6a4f" },
  uploadingLabel: { fontSize: 12, fontWeight: "700", color: "#f59e0b" },
  pendingLabel: { fontSize: 12, fontWeight: "600", color: "#999" },
  progressSection: { marginBottom: 24 },
  progressLabel: { fontSize: 14, fontWeight: "600", color: "#4b6b54", marginBottom: 8 },
  progressValue: { fontWeight: "700", color: "#2d6a4f" },
  progressBar: {
    height: 8,
    backgroundColor: "#e4eee7",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#2d6a4f" },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "#fff3cd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 28,
    gap: 10,
    borderWidth: 1,
    borderColor: "#ffe4b5",
  },
  infoText: { flex: 1, fontSize: 12, color: "#856404", lineHeight: 18 },
  continueBtn: {
    backgroundColor: "#2d6a4f",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
  },
  continueBtnDisabled: { opacity: 0.5 },
  continueBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
