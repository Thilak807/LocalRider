import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';

const Earnings = () => {
  const router = useRouter();

  const data = {
    today: 1250,
    week: 8400,
    month: 32000,
    trips: 12,
    wallet: 5400,
    history: [
      { id: '1', title: 'Payout - Jan 8', amount: -2000 },
      { id: '2', title: 'Trip - Jan 7', amount: 185 },
      { id: '3', title: 'Incentive', amount: 500 },
    ],
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Earnings & Wallet</Text>

        <View style={styles.earnRow}>
          <View style={styles.earnCard}>
            <Text style={styles.cardLabel}>Today</Text>
            <Text style={styles.cardValue}>₹{data.today}</Text>
          </View>

          <View style={styles.earnCard}>
            <Text style={styles.cardLabel}>This week</Text>
            <Text style={styles.cardValue}>₹{data.week}</Text>
          </View>
        </View>

        <View style={styles.walletCard}>
          <Text style={styles.cardLabel}>Wallet balance</Text>
          <Text style={[styles.cardValue, { fontSize: 22 }]}>₹{data.wallet}</Text>
          <TouchableOpacity style={styles.withdrawBtn} onPress={() => {}}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Withdraw</Text>
          </TouchableOpacity>
        </View>

        <Text style={{ marginTop: 12, fontWeight: '700' }}>Payout / Activity</Text>
        <FlatList
          data={data.history}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              <Text>{item.title}</Text>
              <Text style={{ fontWeight: '700' }}>₹{item.amount}</Text>
            </View>
          )}
        />

        <View style={{ marginTop: 12 }}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={{ fontWeight: '700' }}>Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Earnings;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  earnRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  earnCard: { flex: 1, backgroundColor: '#f3f6f4', padding: 12, borderRadius: 8, alignItems: 'center' },
  cardLabel: { color: '#666', fontWeight: '600' },
  cardValue: { fontSize: 18, fontWeight: '700', marginTop: 6 },
  walletCard: { marginTop: 12, backgroundColor: '#eef8f0', padding: 14, borderRadius: 8 },
  withdrawBtn: { marginTop: 10, backgroundColor: '#2d6a4f', padding: 10, borderRadius: 8, alignItems: 'center' },
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  backBtn: { marginTop: 12, padding: 12, borderRadius: 8, backgroundColor: '#eee', alignItems: 'center' },
});
