import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, FlatList, Alert, Animated, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React, { useState, useRef, useEffect } from "react";

interface Transaction {
  id: string;
  type: "earning" | "payout" | "bonus" | "deduction";
  title: string;
  amount: number;
  date: string;
  icon: string;
}

const mockTransactions: Transaction[] = [
  { id: "1", type: "earning", title: "Trip Earning", amount: 450, date: "Today at 2:30 PM", icon: "add-circle" },
  { id: "2", type: "payout", title: "Bank Transfer", amount: -5000, date: "Dec 20", icon: "arrow-back-circle" },
  { id: "3", type: "bonus", title: "Referral Bonus", amount: 500, date: "Dec 18", icon: "gift" },
  { id: "4", type: "earning", title: "Trip Earning", amount: 320, date: "Dec 17", icon: "add-circle" },
  { id: "5", type: "deduction", title: "Support Charge", amount: -50, date: "Dec 15", icon: "remove-circle" },
  { id: "6", type: "earning", title: "Trip Earning", amount: 280, date: "Dec 14", icon: "add-circle" },
];

export default function DriverWallet() {
  const walletBalance = 8750;
  const cashCollected = 2400;
  
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleRequestPayout = () => {
    if (walletBalance < 1000) {
      Alert.alert("❌ Insufficient Balance", "Minimum payout amount is ₹1,000");
      return;
    }
    Alert.alert(
      "✓ Payout Requested",
      `Your payout of ₹${walletBalance} has been initiated.\nIt will reach your bank account in 2-3 business days.`
    );
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case "earning":
      case "bonus":
        return "#4caf50";
      case "payout":
      case "deduction":
        return "#d32f2f";
      default:
        return "#666";
    }
  };

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <Pressable
      style={({ pressed }) => [
        styles.transactionItem,
        pressed && { transform: [{ scale: 0.98 }] },
      ]}
    >
      <View
        style={[
          styles.transactionIcon,
          {
            backgroundColor: getTransactionColor(item.type) + "15",
          },
        ]}
      >
        <Ionicons
          name={item.icon}
          size={22}
          color={getTransactionColor(item.type)}
        />
      </View>
      <View style={styles.transactionInfo}>
        <Text style={styles.transactionTitle}>{item.title}</Text>
        <Text style={styles.transactionDate}>{item.date}</Text>
      </View>
      <Text
        style={[
          styles.transactionAmount,
          { color: getTransactionColor(item.type) },
        ]}
      >
        {item.amount > 0 ? "+" : ""} ₹{Math.abs(item.amount)}
      </Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Wallet</Text>
            <Text style={styles.headerSubtitle}>Manage your earnings</Text>
          </View>
          <View style={styles.headerIcon}>
            <Ionicons name="wallet" size={28} color="#fff" />
          </View>
        </View>

        {/* Wallet Balance Card with Animation */}
        <Animated.View
          style={[
            styles.balanceCard,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.balanceContent}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>₹ {walletBalance}</Text>
            <Text style={styles.balanceSubtext}>Ready to withdraw</Text>
          </View>
          <View style={styles.balanceIcon}>
            <Text style={styles.balanceIconText}>💰</Text>
          </View>
        </Animated.View>

        {/* Cash Collected Cards */}
        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <View style={styles.infoIconBox}>
              <Ionicons name="cash" size={28} color="#00A651" />
            </View>
            <Text style={styles.infoCardLabel}>Cash Collected</Text>
            <Text style={styles.infoCardValue}>₹ {cashCollected}</Text>
          </View>
          <View style={styles.infoCard}>
            <View style={styles.infoIconBox}>
              <Ionicons name="trending-up" size={28} color="#4caf50" />
            </View>
            <Text style={styles.infoCardLabel}>This Month</Text>
            <Text style={styles.infoCardValue}>₹ 12,450</Text>
          </View>
        </View>

        {/* Payout Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Request Payout</Text>
          <View style={styles.bankDetailsCard}>
            <View style={styles.bankRow}>
              <View style={styles.bankIconBox}>
                <Ionicons name="document-text" size={24} color="#00A651" />
              </View>
              <View style={styles.bankInfo}>
                <Text style={styles.bankName}>HDFC Bank</Text>
                <Text style={styles.bankAccount}>Account: ****1234</Text>
              </View>
              <Ionicons name="checkmark-circle" size={24} color="#4caf50" />
            </View>
          </View>
          <Pressable
            style={({ pressed }) => [
              styles.payoutBtn,
              pressed && { transform: [{ scale: 0.97 }] },
            ]}
            onPress={handleRequestPayout}
          >
            <Ionicons name="arrow-down-circle" size={22} color="#fff" />
            <Text style={styles.payoutBtnText}>Request Payout</Text>
          </Pressable>
        </View>

        {/* Transaction History */}
        <View style={styles.section}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All →</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={mockTransactions}
            renderItem={renderTransaction}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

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
    backgroundColor: "#00A651",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  headerTitle: { fontWeight: "900", fontSize: 28, color: "#fff" },
  headerSubtitle: { fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 4 },
  headerIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  balanceCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 16,
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 16,
    borderWidth: 0,
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  balanceContent: { flex: 1 },
  balanceLabel: { fontSize: 13, color: "#999", fontWeight: "700", marginBottom: 8 },
  balanceAmount: { fontSize: 36, fontWeight: "900", color: "#00A651", marginBottom: 4 },
  balanceSubtext: { fontSize: 12, color: "#4caf50", fontWeight: "600" },
  balanceIcon: {
    width: 70,
    height: 70,
    borderRadius: 18,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },
  balanceIconText: { fontSize: 40 },
  infoGrid: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 20,
  },
  infoCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  infoIconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  infoCardLabel: { fontSize: 12, color: "#666", fontWeight: "600", marginBottom: 6 },
  infoCardValue: { fontSize: 18, fontWeight: "800", color: "#00A651" },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: {
    fontWeight: "800",
    fontSize: 16,
    color: "#1f3b2f",
    marginBottom: 12,
  },
  bankDetailsCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  bankRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  bankIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#f0f5f3",
    justifyContent: "center",
    alignItems: "center",
  },
  bankInfo: { flex: 1 },
  bankName: { fontSize: 15, fontWeight: "700", color: "#1f3b2f" },
  bankAccount: { fontSize: 12, color: "#999", marginTop: 4, fontWeight: "500" },
  payoutBtn: {
    flexDirection: "row",
    backgroundColor: "#00A651",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#00A651",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  payoutBtnText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  viewAllText: { fontSize: 13, color: "#00A651", fontWeight: "700" },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  transactionInfo: { flex: 1 },
  transactionTitle: { fontSize: 14, fontWeight: "700", color: "#1f3b2f" },
  transactionDate: { fontSize: 12, color: "#999", marginTop: 3, fontWeight: "500" },
  transactionAmount: { fontSize: 15, fontWeight: "800" },
  spacer: { height: 20 },
});
