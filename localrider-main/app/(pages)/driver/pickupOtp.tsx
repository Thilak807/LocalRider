import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const PickupOtp = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [arrived, setArrived] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const markArrived = () => setArrived(true);
  const verify = () => {
    if (!/^\d{4}$/.test(otp)) {
      setError('Enter 4-digit OTP from passenger');
      return;
    }
    setError('');
    // Pass trip data to ongoing trip screen
    router.push({
      pathname: '/(pages)/driver/ongoingTrip',
      params: {
        requestId: params.requestId,
        pickup: params.pickup,
        distanceToPickupKm: params.distanceToPickupKm,
        tripType: params.tripType,
        estimatedFare: params.estimatedFare,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Pickup & OTP Verification</Text>
        
        {/* Trip Details Card */}
        <View style={styles.tripCard}>
          <Text style={styles.cardLabel}>Pickup Location</Text>
          <Text style={styles.cardValue}>{params.pickup || 'Loading...'}</Text>
          
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={styles.cardLabel}>Type</Text>
              <Text style={styles.cardValue}>{params.tripType || 'Local Toto'}</Text>
            </View>
            <View style={styles.col}>
              <Text style={styles.cardLabel}>Estimated Fare</Text>
              <Text style={styles.cardValue}>{params.estimatedFare || '₹--'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          {!arrived ? (
            <>
              <Text style={{ color: '#666' }}>Reach pickup location to continue.</Text>
              <TouchableOpacity style={[styles.primary, { marginTop: 12 }]} onPress={markArrived}>
                <Text style={styles.primaryText}>Arrived</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={{ color: '#00A651', fontWeight: '700' }}>Passenger OTP</Text>
              <TextInput style={styles.input} keyboardType="number-pad" value={otp} onChangeText={setOtp} placeholder="Enter 4-digit OTP" maxLength={4} />
              <TouchableOpacity style={styles.primary} onPress={verify}>
                <Text style={styles.primaryText}>Verify & Start Ride</Text>
              </TouchableOpacity>
              {!!error && <Text style={styles.error}>{error}</Text>}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PickupOtp;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8f7' },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700', color: '#1f3b2f', marginBottom: 16 },
  tripCard: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#e4eee7', padding: 16, marginBottom: 12 },
  cardLabel: { fontSize: 12, color: '#4b6b54', fontWeight: '600', marginBottom: 4 },
  cardValue: { fontSize: 16, color: '#1f3b2f', fontWeight: '700', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  col: { flex: 1 },
  card: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#e4eee7', padding: 16, marginBottom: 20 },
  input: { backgroundColor: '#f6f8f7', borderWidth: 1, borderColor: '#e4eee7', borderRadius: 8, padding: 12, marginTop: 8, fontSize: 18, letterSpacing: 4 },
  primary: { marginTop: 12, backgroundColor: '#00A651', padding: 14, borderRadius: 8, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  error: { marginTop: 8, color: '#b00020', fontWeight: '600' },
});
