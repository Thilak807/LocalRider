import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { useRouter } from 'expo-router';

const OngoingTrip = () => {
  const router = useRouter();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const formatTimer = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    return `${m}:${ss}`;
  };

  const callCustomer = () => {
    // demo: open phone dialer (no number provided)
    Linking.openURL('tel:');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Ongoing Trip</Text>

        <View style={styles.mapPlaceholder}>
          <Text style={{ color: '#666' }}>Map / Navigation placeholder</Text>
        </View>

        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.label}>ETA / Timer</Text>
            <Text style={styles.value}>{formatTimer(seconds)}</Text>
          </View>

          <View>
            <Text style={styles.label}>Distance left</Text>
            <Text style={styles.value}>3.4 km</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.smallBtn} onPress={callCustomer}>
            <Text style={{ color: '#fff' }}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallBtn} onPress={() => router.push('/(pages)/tripCompleted')}>
            <Text style={{ color: '#fff' }}>Complete Trip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OngoingTrip;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  mapPlaceholder: { height: 220, backgroundColor: '#eef6ef', borderRadius: 8, marginTop: 12, alignItems: 'center', justifyContent: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  label: { color: '#666', fontWeight: '600' },
  value: { fontSize: 18, fontWeight: '700', marginTop: 6 },
  actionsRow: { marginTop: 20, flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  smallBtn: { flex: 1, backgroundColor: '#2d6a4f', padding: 12, borderRadius: 8, alignItems: 'center' },
});
