import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const TripCompleted = () => {
  const router = useRouter();

  const summary = {
    distance: '8.2 km',
    fare: 185,
    tax: 12,
    total: 197,
    paymentMode: 'Cash',
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Trip Completed</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Distance</Text>
          <Text style={styles.value}>{summary.distance}</Text>

          <Text style={styles.label}>Fare</Text>
          <Text style={styles.value}>₹{summary.fare}</Text>

          <Text style={styles.label}>Tax</Text>
          <Text style={styles.value}>₹{summary.tax}</Text>

          <Text style={styles.label}>Total</Text>
          <Text style={[styles.value, { fontSize: 20 }]}>₹{summary.total}</Text>

          <Text style={styles.label}>Payment mode</Text>
          <Text style={styles.value}>{summary.paymentMode}</Text>
        </View>

        <View style={{ marginTop: 18 }}>
          <TouchableOpacity style={styles.finishBtn} onPress={() => router.replace('/(pages)/driverDashboard')}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TripCompleted;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  card: { marginTop: 12, backgroundColor: '#f7f7f7', padding: 14, borderRadius: 8 },
  label: { color: '#666', marginTop: 8, fontWeight: '600' },
  value: { fontSize: 16, fontWeight: '700', marginTop: 4 },
  finishBtn: { marginTop: 8, padding: 14, borderRadius: 8, backgroundColor: '#2d6a4f', alignItems: 'center' },
});
