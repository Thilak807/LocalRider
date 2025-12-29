import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert, Pressable, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useRef } from "react";

interface Trip {
  id: string;
  pickup: string;
  dropoff: string;
  fare: number;
  date: string;
  time: string;
  distance: string;
  duration: string;
  status: "completed" | "cancelled";
}

const mockTrips: Trip[] = [
  {
    id: "1",
    pickup: "Tech Park, Bangalore",
    dropoff: "Airport, Bangalore",
    fare: 450,
    date: "Dec 25, 2024",
    time: "2:30 PM",
    distance: "35 km",
    duration: "45 min",
    status: "completed",
  },
  {
    id: "2",
    pickup: "MG Road, Bangalore",
    dropoff: "Whitefield, Bangalore",
    fare: 320,
    date: "Dec 24, 2024",
    time: "10:15 AM",
    distance: "22 km",
    duration: "35 min",
    status: "completed",
  },
  {
    id: "3",
    pickup: "Indiranagar, Bangalore",
    dropoff: "Koramangala, Bangalore",
    fare: 280,
    date: "Dec 23, 2024",
    time: "5:45 PM",
    distance: "18 km",
    duration: "28 min",
    status: "completed",
  },
  {
    id: "4",
    pickup: "Marathahalli, Bangalore",
    dropoff: "Bannerghatta Road, Bangalore",
    fare: 0,
    date: "Dec 23, 2024",
    time: "3:20 PM",
    distance: "12 km",
    duration: "20 min",
    status: "cancelled",
  },
  {
    id: "5",
    pickup: "Domlur, Bangalore",
    dropoff: "Hebbal, Bangalore",
    fare: 360,
    date: "Dec 22, 2024",
    time: "7:00 PM",
    distance: "28 km",
    duration: "38 min",
    status: "completed",
  },
];

export default function DriverTrips() {
  const scaleAnims = useRef(mockTrips.map(() => new Animated.Value(1))).current;

  const handleViewReceipt = (trip: Trip) => {
    Alert.alert(
      "📋 Trip Details",
      `From: ${trip.pickup}\nTo: ${trip.dropoff}\nFare: ₹${trip.fare}\nDistance: ${trip.distance}\nDuration: ${trip.duration}`
    );
  };

  const onPressIn = (index: number) => {
    Animated.spring(scaleAnims[index], {
      toValue: 0.98,
      friction: 6,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = (index: number) => {
    Animated.spring(scaleAnims[index], {
      toValue: 1,
      friction: 6,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const renderTrip = ({ item, index }: { item: Trip; index: number }) => (
    <Animated.View
      style={[
        {
          transform: [{ scale: scaleAnims[index] }],
        },
      ]}
    >
      <Pressable
        onPressIn={() => onPressIn(index)}
        onPressOut={() => onPressOut(index)}
        style={styles.tripCard}
      >
        <View style={styles.tripHeader}>
          <View>
            <Text style={styles.tripDate}>{item.date} • {item.time}</Text>
            <Text style={styles.tripRoute}>{item.distance} • {item.duration}</Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  item.status === "completed" ? "#e8f5e9" : "#ffebee",
              },
            ]}
          >
            <Ionicons
              name={item.status === "completed" ? "checkmark-circle" : "close-circle"}
              size={16}
              color={item.status === "completed" ? "#00A651" : "#d32f2f"}
            />
            <Text
              style={[
                styles.statusText,
                {
                  color:
                    item.status === "completed" ? "#00A651" : "#d32f2f",
                },
              ]}
            >
              {item.status === "completed" ? "Completed" : "Cancelled"}
            </Text>
          </View>
        </View>

        <View style={styles.tripBody}>
          <View style={styles.locationRow}>
            <View style={styles.locationDot} />
            <Text style={styles.locationText} numberOfLines={1}>
              {item.pickup}
            </Text>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.locationRow}>
            <View style={[styles.locationDot, styles.locationDotEnd]} />
            <Text style={styles.locationText} numberOfLines={1}>
              {item.dropoff}
            </Text>
          </View>
        </View>

        <View style={styles.tripFooter}>
          <View>
            <Text style={styles.fareLabel}>Fare</Text>
            <Text style={styles.fareAmount}>₹ {item.fare}</Text>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.receiptBtn,
              pressed && { transform: [{ scale: 0.95 }] },
            ]}
            onPress={() => handleViewReceipt(item)}
          >
            <Ionicons name="document-text" size={18} color="#00A651" />
            <Text style={styles.receiptBtnText}>Receipt</Text>
          </Pressable>
        </View>
      </Pressable>
    </Animated.View>
  );

  const totalTrips = mockTrips.filter((t) => t.status === "completed").length;
  const totalEarnings = mockTrips.reduce((sum, t) => sum + t.fare, 0);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Trips</Text>
          <Text style={styles.headerSubtitle}>Your ride history</Text>
        </View>
        <View style={styles.headerIcon}>
          <Ionicons name="time" size={28} color="#00A651" />
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <View style={styles.statIconBox}>
            <Ionicons name="checkmark-done-circle" size={24} color="#4caf50" />
          </View>
          <Text style={styles.statLabel}>Completed</Text>
          <Text style={styles.statValue}>{totalTrips}</Text>
        </View>
        <View style={styles.statBox}>
          <View style={styles.statIconBox}>
            <Ionicons name="cash" size={24} color="#00A651" />
          </View>
          <Text style={styles.statLabel}>Earnings</Text>
          <Text style={styles.statValue}>₹{totalEarnings}</Text>
        </View>
      </View>

      <FlatList
        data={mockTrips}
        renderItem={renderTrip}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 12,
    marginVertical: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "600",
    marginBottom: 6,
  },
  statValue: { fontSize: 18, fontWeight: "800", color: "#00A651" },
  listContent: { paddingHorizontal: 16, paddingBottom: 20 },
  tripCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 0,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  tripHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 14,
    backgroundColor: "#f9fdfb",
    borderBottomWidth: 1,
    borderColor: "#e4eee7",
  },
  tripDate: { fontSize: 13, color: "#666", fontWeight: "700" },
  tripRoute: { fontSize: 12, color: "#999", marginTop: 4 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statusText: { fontSize: 12, fontWeight: "700" },
  tripBody: { paddingHorizontal: 14, paddingVertical: 12 },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 6,
  },
  locationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#00A651",
    borderWidth: 3,
    borderColor: "#fff",
  },
  locationDotEnd: {
    backgroundColor: "#4caf50",
  },
  locationText: {
    flex: 1,
    fontSize: 13,
    color: "#4b6b54",
    fontWeight: "600",
  },
  routeLine: {
    width: 2,
    height: 16,
    backgroundColor: "#e4eee7",
    marginLeft: 5,
  },
  tripFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#e4eee7",
  },
  fareLabel: { fontSize: 11, color: "#999", fontWeight: "600" },
  fareAmount: { fontSize: 18, fontWeight: "800", color: "#00A651", marginTop: 4 },
  receiptBtn: {
    flexDirection: "row",
    backgroundColor: "#dff0e0",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    gap: 6,
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  receiptBtnText: { fontSize: 13, color: "#00A651", fontWeight: "700" },
});
