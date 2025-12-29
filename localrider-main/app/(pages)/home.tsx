import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Animated, Easing, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AvailabilityToggle from "@/components/availabilityToggle";
import SocketStatus from "@/components/socketStatus";

type RideRequest = {
  id: string;
  pickup: string;
  distanceToPickupKm: number;
  tripType: string;
  estimatedFare: string;
  ttl: number;
};

const Home = () => {
  const router = useRouter();

  const [online, setOnline] = useState(false);
  const [statusText, setStatusText] = useState("You are offline");
  const [request, setRequest] = useState<RideRequest | null>(null);
  const [countdown, setCountdown] = useState(0);

  const sheetAnim = useRef(new Animated.Value(1)).current; // 1 = lowered, 0 = raised
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1200, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 1200, easing: Easing.in(Easing.quad), useNativeDriver: true }),
      ])
    ).start();
  }, [pulse]);

  useEffect(() => {
    Animated.timing(sheetAnim, { toValue: request ? 0 : 1, duration: 220, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  }, [request, sheetAnim]);

  useEffect(() => {
    if (!request) return;
    setCountdown(request.ttl);
    const id = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(id);
          setRequest(null);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [request]);

  const triggerMockRequest = () => {
    setRequest({
      id: "req-1",
      pickup: "Church St, Ashok Nagar",
      distanceToPickupKm: 1.8,
      tripType: "Local Toto",
      estimatedFare: "?186-?205",
      ttl: 12,
    });
    setStatusText("Incoming trip request");
  };

  const toggleOnline = () => {
    const next = !online;
    setOnline(next);
    setStatusText(next ? "You're online � finding trips" : "You are offline");
    if (!next) {
      setRequest(null);
      setCountdown(0);
    }
  };

  const handleAccept = () => {
    if (!request) return;
    setStatusText("Head to pickup");
    router.push({
      pathname: "/(pages)/driver/pickupOtp",
      params: {
        requestId: request.id,
        pickup: request.pickup,
        distanceToPickupKm: request.distanceToPickupKm.toString(),
        tripType: request.tripType,
        estimatedFare: request.estimatedFare,
      },
    });
    setRequest(null);
  };

  const handleDecline = () => {
    setStatusText("Declined. Finding trips");
    setRequest(null);
    setCountdown(0);
  };

  const sheetTranslate = sheetAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 32] });

  const renderMap = () => {
    return (
      <View style={styles.mockMapContainer}>
        {/* Simulated Map Background */}
        <View style={styles.mapGrid}>
          <Ionicons name="location" size={64} color="rgba(45,106,79,0.3)" style={{ marginTop: 40 }} />
          <Text style={styles.mapPlaceholderText}>📍 Bangalore</Text>
          <Text style={styles.mapPlaceholderSub}>Your location</Text>
        </View>

        {/* Demand Zones Grid */}
        <View style={styles.zonesGrid}>
          <View style={styles.zoneItem}>
            <View style={styles.zoneDot} />
            <Text style={styles.zoneLabel}>High demand</Text>
          </View>
          <View style={styles.zoneItem}>
            <View style={[styles.zoneDot, { backgroundColor: "#f4b03f" }]} />
            <Text style={styles.zoneLabel}>Peak</Text>
          </View>
          <View style={styles.zoneItem}>
            <View style={[styles.zoneDot, { backgroundColor: "#52b788" }]} />
            <Text style={styles.zoneLabel}>Busy soon</Text>
          </View>
        </View>

        {/* Animated Driver Location Pulse */}
        {online && (
          <Animated.View
            style={[
              styles.pulseRing,
              {
                transform: [
                  {
                    scale: pulse.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.96, 1.08],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.driverMarker} />
          </Animated.View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Text style={styles.brand}>Driver</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <SocketStatus />
          <AvailabilityToggle />
        </View>
      </View>

      <View style={styles.mapWrap}>{renderMap()}</View>

      <Animated.View style={[styles.sheet, { transform: [{ translateY: sheetTranslate }] }]}> 
        <View style={styles.sheetHeader}>
          <View>
            <Text style={styles.statusTitle}>{statusText}</Text>
            <Text style={styles.statusSub}>{online ? "Live location sharing on" : "Go online to start receiving trips"}</Text>
          </View>
          <Pressable style={[styles.goButton, online && styles.goButtonActive]} onPress={toggleOnline}>
            <Text style={[styles.goButtonText, online && { color: "#fff" }]}>{online ? "GO OFFLINE" : "GO ONLINE"}</Text>
          </Pressable>
        </View>

        {!request && (
          <View style={styles.infoRow}>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Demand nearby</Text>
              <Text style={styles.infoValue}>3 zones</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Today</Text>
              <Text style={styles.infoValue}>?0  0 trips</Text>
            </View>
            <Pressable style={styles.infoCard} onPress={online ? triggerMockRequest : undefined}>
              <Text style={styles.infoLabel}>Test</Text>
              <Text style={[styles.infoValue, { color: online ? "#2d6a4f" : "#999" }]}>{online ? "Simulate request" : "Go online"}</Text>
            </Pressable>
          </View>
        )}

        {request && (
          <View style={styles.requestCard}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={styles.requestTitle}>Incoming trip</Text>
              <Text style={styles.countdown}>{countdown}s</Text>
            </View>
            <Text style={styles.pickup}>{request.pickup}</Text>
            <View style={styles.rowBetween}>
              <Text style={styles.meta}>Pickup: {request.distanceToPickupKm.toFixed(1)} km</Text>
              <Text style={styles.meta}>{request.tripType}</Text>
            </View>
            <Text style={[styles.meta, { marginTop: 4 }]}>Est. fare {request.estimatedFare}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity style={[styles.actionButton, styles.decline]} onPress={handleDecline}>
                <Text style={styles.actionText}>Decline</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.accept]} onPress={handleAccept}>
                <Text style={[styles.actionText, { color: "#fff" }]}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {!request && (
          <View style={styles.statusStrip}>
            <Ionicons name={online ? "checkmark-circle" : "ellipse-outline"} size={16} color={online ? "#2d6a4f" : "#666"} />
            <Text style={styles.statusStripText}>{online ? "Finding trips" : "You are offline"}</Text>
          </View>
        )}
      </Animated.View>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f8f7" },
  topBar: { paddingHorizontal: 16, paddingVertical: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  brand: { fontWeight: "800", color: "#1f3b2f", fontSize: 16 },
  mapWrap: { flex: 1, backgroundColor: "#dfe9e3" },
  mockMapContainer: {
    flex: 1,
    backgroundColor: "#e9f3ec",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  mapGrid: { alignItems: "center" },
  mapPlaceholderText: { fontSize: 20, fontWeight: "700", color: "#2d6a4f", marginTop: 12 },
  mapPlaceholderSub: { fontSize: 14, color: "#4b6b54", marginTop: 4 },
  zonesGrid: {
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  zoneItem: { alignItems: "center", flex: 1 },
  zoneDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#d00000" },
  zoneLabel: { fontSize: 12, color: "#4b6b54", marginTop: 6, fontWeight: "600" },
  pulseRing: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  driverMarker: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#2d6a4f",
    borderWidth: 3,
    borderColor: "rgba(45,106,79,0.25)",
  },
  sheet: { position: "absolute", left: 0, right: 0, bottom: 0, backgroundColor: "#fff", padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: -2 }, elevation: 6 },
  sheetHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  statusTitle: { fontSize: 16, fontWeight: "700", color: "#1f3b2f" },
  statusSub: { color: "#4b6b54", marginTop: 4 },
  goButton: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, borderWidth: 1.2, borderColor: "#2d6a4f", backgroundColor: "#f4fbf6" },
  goButtonActive: { backgroundColor: "#2d6a4f", borderColor: "#2d6a4f" },
  goButtonText: { fontWeight: "800", color: "#2d6a4f" },
  infoRow: { flexDirection: "row", gap: 10, marginBottom: 10 },
  infoCard: { flex: 1, backgroundColor: "#f6faf7", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#e4eee7" },
  infoLabel: { color: "#4b6b54", fontSize: 12 },
  infoValue: { color: "#1f3b2f", fontWeight: "700", marginTop: 4 },
  requestCard: { backgroundColor: "#f8fbf8", borderRadius: 12, padding: 14, borderWidth: 1, borderColor: "#e2efe6", marginTop: 4 },
  requestTitle: { fontWeight: "700", fontSize: 15, color: "#1f3b2f" },
  pickup: { marginTop: 6, fontWeight: "700", color: "#1f3b2f" },
  meta: { color: "#4b6b54" },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  countdown: { fontWeight: "800", color: "#d00000" },
  actionRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  actionButton: { flex: 1, alignItems: "center", paddingVertical: 12, borderRadius: 10 },
  decline: { backgroundColor: "#fff3f3", borderWidth: 1, borderColor: "#f2c4c4" },
  accept: { backgroundColor: "#2d6a4f" },
  actionText: { fontWeight: "700", color: "#1f3b2f" },
  statusStrip: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 12 },
  statusStripText: { color: "#1f3b2f", fontWeight: "600" },
});
