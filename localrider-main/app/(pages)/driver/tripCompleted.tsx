import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Modal } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const TripCompleted = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  const estimatedFare = params.estimatedFare as string || '₹186-₹205';
  const baseFare = 185;
  const tax = 12;
  const total = 197;

  const [mode, setMode] = useState('Cash');
  const [rating, setRating] = useState(0);
  const [showUPIModal, setShowUPIModal] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [upiScanned, setUpiScanned] = useState(false);

  const handleUPISelect = () => {
    setMode('UPI');
    setShowUPIModal(true);
  };

  const handleScanQR = () => {
    Alert.alert('QR Scanner', 'QR Code scanning initiated. (Mock implementation)', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Simulate Scan',
        onPress: () => {
          setUpiId('receiver@upi');
          setUpiScanned(true);
          Alert.alert('✓ Success', 'UPI ID scanned: receiver@upi');
        },
      },
    ]);
  };

  const handleManualUPI = () => {
    if (!upiId.trim()) {
      Alert.alert('Error', 'Please enter a valid UPI ID');
      return;
    }
    if (!upiId.includes('@')) {
      Alert.alert('Error', 'Invalid UPI ID format. Use format: name@bankname');
      return;
    }
    setUpiScanned(true);
    Alert.alert('✓ UPI ID Added', `Payment will be sent to: ${upiId}`);
  };

  const handleConfirmPayment = () => {
    if (mode === 'UPI' && !upiId) {
      Alert.alert('Error', 'Please scan or enter UPI ID first');
      return;
    }
    Alert.alert('✓ Payment Confirmed', `Payment of ₹${total} via ${mode} received successfully`);
    setShowUPIModal(false);
  };

  const submitRating = () => {
    router.replace('/(pages)/home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container}>
        {/* Trip Completed Header */}
        <View style={styles.successHeader}>
          <Ionicons name="checkmark-circle" size={64} color="#00A651" />
          <Text style={styles.title}>Trip Completed!</Text>
        </View>

        {/* Fare Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Fare Summary</Text>
          
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Base Fare</Text>
            <Text style={styles.value}>₹{baseFare}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.rowBetween}>
            <Text style={styles.label}>Service Tax</Text>
            <Text style={styles.value}>₹{tax}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.rowBetween}>
            <Text style={[styles.label, { fontWeight: '700' }]}>Total Earned</Text>
            <Text style={[styles.value, { fontSize: 20, color: '#00A651' }]}>₹{total}</Text>
          </View>

          <Text style={[styles.label, { marginTop: 12, fontSize: 11 }]}>
            Trip: {params.tripType || 'Local Toto'} • {params.distanceToPickupKm || '3.4'} km
          </Text>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.label}>Payment Method</Text>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <TouchableOpacity
              style={[styles.payChip, { backgroundColor: mode === 'Cash' ? '#00A651' : '#eef6ef', flex: 1 }]}
              onPress={() => setMode('Cash')}
            >
              <Ionicons name="cash" size={20} color={mode === 'Cash' ? '#fff' : '#00A651'} />
              <Text style={{ color: mode === 'Cash' ? '#fff' : '#00A651', fontWeight: '700', marginTop: 6 }}>Cash</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.payChip, { backgroundColor: mode === 'UPI' ? '#00A651' : '#eef6ef', flex: 1 }]}
              onPress={handleUPISelect}
            >
              <Ionicons name="qr-code" size={20} color={mode === 'UPI' ? '#fff' : '#00A651'} />
              <Text style={{ color: mode === 'UPI' ? '#fff' : '#00A651', fontWeight: '700', marginTop: 6 }}>UPI</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Passenger Rating */}
        <View style={styles.section}>
          <Text style={styles.label}>Rate Your Passenger</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 16 }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)}>
                <Ionicons name={star <= rating ? 'star' : 'star-outline'} size={36} color={star <= rating ? '#00A651' : '#ccc'} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Submit Button */}
        <View style={{ marginBottom: 20 }}>
          <TouchableOpacity style={styles.finishBtn} onPress={submitRating}>
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* UPI Payment Modal */}
      <Modal visible={showUPIModal} transparent animationType="slide" onRequestClose={() => setShowUPIModal(false)}>
        <SafeAreaView style={styles.modalContainer}>
          <ScrollView style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowUPIModal(false)}>
                <Ionicons name="chevron-back" size={24} color="#1f3b2f" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>UPI Payment</Text>
              <View style={{ width: 24 }} />
            </View>

            {/* Amount */}
            <View style={[styles.card, { alignItems: 'center', marginBottom: 24 }]}>
              <Text style={{ color: '#666', fontSize: 14, marginBottom: 8 }}>Amount to be paid</Text>
              <Text style={{ fontSize: 32, fontWeight: '700', color: '#00A651' }}>₹{total}</Text>
            </View>

            {/* QR Scanner Section */}
            <Text style={[styles.label, { marginLeft: 16 }]}>Scan Payment QR Code</Text>
            <TouchableOpacity style={styles.qrBox} onPress={handleScanQR}>
              <Ionicons name="qr-code" size={48} color="#00A651" />
              <Text style={{ color: '#00A651', fontWeight: '700', marginTop: 8, fontSize: 14 }}>Tap to Scan</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20, paddingHorizontal: 16 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: '#e4eee7' }} />
              <Text style={{ marginHorizontal: 12, color: '#999', fontWeight: '600' }}>OR</Text>
              <View style={{ flex: 1, height: 1, backgroundColor: '#e4eee7' }} />
            </View>

            {/* Manual UPI Entry */}
            <View style={{ paddingHorizontal: 16 }}>
              <Text style={[styles.label, { marginBottom: 12 }]}>Enter UPI ID Manually</Text>
              <TextInput
                style={styles.upiInput}
                placeholder="name@bankname (e.g. john@okhdfcbank)"
                placeholderTextColor="#999"
                value={upiId}
                onChangeText={setUpiId}
                keyboardType="email-address"
              />
              {upiScanned && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                  <Ionicons name="checkmark-circle" size={16} color="#00A651" />
                  <Text style={{ color: '#00A651', fontWeight: '600', marginLeft: 6, fontSize: 12 }}>UPI ID Verified</Text>
                </View>
              )}
            </View>

            {/* Action Buttons */}
            <View style={{ paddingHorizontal: 16, marginTop: 24, marginBottom: 20 }}>
              <TouchableOpacity
                style={[styles.finishBtn, !upiId && { backgroundColor: '#ccc' }]}
                onPress={handleManualUPI}
                disabled={!upiId}
              >
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>Confirm UPI ID</Text>
              </TouchableOpacity>

              {upiScanned && (
                <TouchableOpacity
                  style={[styles.finishBtn, { marginTop: 12, backgroundColor: '#00A651' }]}
                  onPress={handleConfirmPayment}
                >
                  <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>Complete Payment</Text>
                </TouchableOpacity>
              )}
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

export default TripCompleted;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8f7' },
  container: { padding: 16 },
  successHeader: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#1f3b2f', marginTop: 12 },
  card: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#e4eee7', padding: 16, marginBottom: 16 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1f3b2f', marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  divider: { height: 1, backgroundColor: '#e4eee7', marginVertical: 10 },
  label: { color: '#4b6b54', fontWeight: '600', fontSize: 14 },
  value: { color: '#1f3b2f', fontWeight: '700', fontSize: 16 },
  section: { backgroundColor: '#fff', borderRadius: 10, borderWidth: 1, borderColor: '#e4eee7', padding: 16, marginBottom: 16 },
  payChip: { paddingVertical: 12, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, borderColor: '#e4eee7', alignItems: 'center', justifyContent: 'center' },
  finishBtn: { padding: 16, borderRadius: 10, backgroundColor: '#00A651', alignItems: 'center', marginTop: 8 },
  modalContainer: { flex: 1, backgroundColor: '#f6f8f7' },
  modalContent: { flex: 1, paddingTop: 12 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderColor: '#e4eee7', marginBottom: 16 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1f3b2f' },
  qrBox: { marginHorizontal: 16, padding: 32, backgroundColor: '#fff', borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: '#e4eee7', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  upiInput: { backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#e4eee7', paddingHorizontal: 12, paddingVertical: 12, fontSize: 14, color: '#1f3b2f' },
});
