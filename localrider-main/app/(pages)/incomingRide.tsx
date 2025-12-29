import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';

const IncomingRide = () => {
  const router = useRouter();

  const ride = {
    pickup: 'MG Road, Bengaluru',
    drop: 'Koramangala, Bengaluru',
    distance: '8.2 km',
    fareEstimate: 185,
    riderName: 'Rahul',
  };

  const accept = () => {
    // In real app: call backend / socket to accept
    router.push('/(pages)/ongoingTrip');
  };

  const reject = () => {
    Alert.alert('Ride Rejected', 'You rejected the incoming ride.');
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Incoming Ride Request</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Rider</Text>
          <Text style={styles.value}>{ride.riderName}</Text>

          <Text style={styles.label}>Pickup</Text>
          <Text style={styles.value}>{ride.pickup}</Text>

          <Text style={styles.label}>Drop</Text>
          <Text style={styles.value}>{ride.drop}</Text>

          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.label}>Distance</Text>
              <Text style={styles.value}>{ride.distance}</Text>
            </View>

            <View>
              <Text style={styles.label}>Fare est.</Text>
              <Text style={styles.value}>₹{ride.fareEstimate}</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#eee' }]} onPress={reject}>
            <Text style={{ color: '#333', fontWeight: '700' }}>Reject</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#2d6a4f' }]} onPress={accept}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Accept</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default IncomingRide;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  card: { marginTop: 12, backgroundColor: '#f7f7f7', padding: 14, borderRadius: 8 },
  label: { color: '#666', marginTop: 8, fontWeight: '600' },
  value: { fontSize: 16, fontWeight: '700', marginTop: 4 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  actionsRow: { marginTop: 18, flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  actionBtn: { flex: 1, padding: 14, borderRadius: 8, alignItems: 'center' },
});
