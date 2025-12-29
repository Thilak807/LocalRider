import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const DriverDashboard = () => {
  const router = useRouter();
  const [online, setOnline] = useState(false);
  const [gpsOn, setGpsOn] = useState(true);
  const [netOn, setNetOn] = useState(true);
  const [docsValid, setDocsValid] = useState(true);

  // Mocked stats
  const stats = {
    onlineHoursToday: '6h 24m',
    tripsCompleted: 12,
    earningsToday: 1250,
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Driver Dashboard</Text>

        <View style={styles.cardRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Online hours today</Text>
            <Text style={styles.statValue}>{stats.onlineHoursToday}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Trips</Text>
            <Text style={styles.statValue}>{stats.tripsCompleted}</Text>
          </View>
        </View>

        <View style={styles.earnCard}>
          <Text style={styles.statLabel}>Earnings today</Text>
          <Text style={[styles.statValue, { fontSize: 28 }]}>₹{stats.earningsToday}</Text>
        </View>

        <View style={{ marginTop: 18 }}>
          <Text style={styles.statLabel}>Go Online Checks</Text>
          <View style={styles.checkRow}>
            <Text style={styles.checkLabel}>GPS</Text>
            <TouchableOpacity style={[styles.checkChip, { backgroundColor: gpsOn ? '#00A651' : '#eee' }]} onPress={() => setGpsOn(!gpsOn)}>
              <Text style={{ color: gpsOn ? '#fff' : '#333' }}>{gpsOn ? 'On' : 'Off'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.checkRow}>
            <Text style={styles.checkLabel}>Internet</Text>
            <TouchableOpacity style={[styles.checkChip, { backgroundColor: netOn ? '#00A651' : '#eee' }]} onPress={() => setNetOn(!netOn)}>
              <Text style={{ color: netOn ? '#fff' : '#333' }}>{netOn ? 'On' : 'Off'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.checkRow}>
            <Text style={styles.checkLabel}>Documents</Text>
            <TouchableOpacity style={[styles.checkChip, { backgroundColor: docsValid ? '#00A651' : '#eee' }]} onPress={() => setDocsValid(!docsValid)}>
              <Text style={{ color: docsValid ? '#fff' : '#333' }}>{docsValid ? 'Valid' : 'Invalid'}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.statusButton, { backgroundColor: online ? '#00A651' : '#999' }]}
            onPress={() => {
              if (gpsOn && netOn && docsValid) setOnline(true);
              else setOnline(false);
            }}
          >
            <Text style={styles.statusText}>{online ? 'Online' : 'Go Online'}</Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 20 }}>
          <TouchableOpacity style={styles.linkButton} onPress={() => router.push('/(pages)/driver/earnings')}>
            <Text style={styles.linkText}>View Earnings & Wallet</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DriverDashboard;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700' },
  cardRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  statCard: { flex: 1, backgroundColor: '#f3f6f4', padding: 14, borderRadius: 8 },
  statLabel: { color: '#666', fontWeight: '600' },
  statValue: { fontSize: 20, fontWeight: '700', marginTop: 6 },
  earnCard: { marginTop: 12, backgroundColor: '#eef8f0', padding: 16, borderRadius: 8 },
  statusButton: { marginTop: 8, padding: 12, borderRadius: 8, alignItems: 'center' },
  statusText: { color: '#fff', fontWeight: '700' },
  checkRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  checkLabel: { color: '#666', fontWeight: '600' },
  checkChip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 12 },
  linkButton: { marginTop: 8, padding: 12, borderRadius: 8, backgroundColor: '#eee', alignItems: 'center' },
  linkText: { color: '#00A651', fontWeight: '700' },
});
