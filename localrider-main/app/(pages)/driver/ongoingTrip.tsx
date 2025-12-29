import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const OngoingTrip = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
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

  const emergency = () => {
    // demo: show a simple toast-like text; in real app open SOS modal
    alert('Emergency contact triggered (demo)');
  };

  const endTrip = () => {
    router.push({
      pathname: '/(pages)/driver/tripCompleted',
      params: {
        requestId: params.requestId,
        pickup: params.pickup,
        distanceToPickupKm: params.distanceToPickupKm,
        tripType: params.tripType,
        estimatedFare: params.estimatedFare,
        tripDuration: formatTimer(seconds),
      },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        {/* Trip Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#1f3b2f" />
          </TouchableOpacity>
          <Text style={styles.title}>Trip in Progress</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Trip Details */}
        <View style={styles.tripCard}>
          <Text style={styles.cardLabel}>Pickup Location</Text>
          <Text style={styles.cardValue}>{params.pickup || 'Loading...'}</Text>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.cardLabel}>Type</Text>
              <Text style={styles.cardValue}>{params.tripType || 'Local Toto'}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.cardLabel}>Est. Fare</Text>
              <Text style={styles.cardValue}>{params.estimatedFare || '₹--'}</Text>
            </View>
          </View>
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map-outline" size={48} color="#00A651" />
          <Text style={{ color: '#00A651', fontWeight: '700', marginTop: 8 }}>Live Navigation</Text>
          <Text style={{ color: '#4b6b54', marginTop: 4, fontSize: 12 }}>Route to destination</Text>
        </View>

        {/* Timer & Distance */}
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.label}>Trip Duration</Text>
            <Text style={styles.value}>{formatTimer(seconds)}</Text>
          </View>

          <View>
            <Text style={styles.label}>Distance Left</Text>
            <Text style={styles.value}>3.4 km</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.smallBtn} onPress={callCustomer}>
            <Ionicons name="call-outline" size={16} color="#fff" />
            <Text style={{ color: '#fff', marginLeft: 6 }}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.smallBtn, { backgroundColor: '#b00020' }]} onPress={emergency}>
            <Ionicons name="warning-outline" size={16} color="#fff" />
            <Text style={{ color: '#fff', marginLeft: 6 }}>Emergency</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.smallBtn, styles.completeBtn]} onPress={endTrip}>
            <Ionicons name="checkmark-outline" size={16} color="#fff" />
            <Text style={{ color: '#fff', marginLeft: 6 }}>Complete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OngoingTrip;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8f7' },
  container: { padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '700', color: '#1f3b2f' },
  tripCard: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#e4eee7', padding: 16, marginBottom: 12 },
  cardLabel: { fontSize: 12, color: '#4b6b54', fontWeight: '600', marginBottom: 4 },
  cardValue: { fontSize: 16, color: '#1f3b2f', fontWeight: '700', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  col: { flex: 1 },
  mapPlaceholder: { height: 200, backgroundColor: '#eef6ef', borderRadius: 10, marginBottom: 16, alignItems: 'center', justifyContent: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  label: { color: '#4b6b54', fontWeight: '600', fontSize: 12 },
  value: { fontSize: 20, fontWeight: '700', color: '#1f3b2f', marginTop: 6 },
  actionsRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  smallBtn: { flex: 1, flexDirection: 'row', backgroundColor: '#00A651', padding: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  completeBtn: { backgroundColor: '#00A651' },
});
