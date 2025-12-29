import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const DriverLogin = () => {
  const router = useRouter();
  const [mobile, setMobile] = useState('');
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const sendOtp = () => {
    if (!/^\d{10}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setSent(true);
  };

  const verifyOtp = () => {
    if (!/^\d{4}$/.test(otp)) {
      setError('Enter the 4-digit OTP');
      return;
    }
    // Demo: after OTP, go to onboarding docs
    router.replace('/(pages)/driver/onboarding/profileDocs');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Driver Login</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Mobile number</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            value={mobile}
            onChangeText={setMobile}
            placeholder="Enter 10-digit mobile"
            maxLength={10}
          />

          {!sent ? (
            <TouchableOpacity style={styles.primary} onPress={sendOtp}>
              <Text style={styles.primaryText}>Send OTP</Text>
            </TouchableOpacity>
          ) : (
            <>
              <Text style={[styles.label, { marginTop: 12 }]}>Enter OTP</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
                placeholder="4-digit OTP"
                maxLength={4}
              />
              <TouchableOpacity style={styles.primary} onPress={verifyOtp}>
                <Text style={styles.primaryText}>Verify & Continue</Text>
              </TouchableOpacity>
            </>
          )}
          {!!error && <Text style={styles.error}>{error}</Text>}
        </View>

        <View style={{ marginTop: 18 }}>
          <Text style={{ color: '#666' }}>New driver? Complete onboarding after login.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DriverLogin;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700' },
  card: { marginTop: 12, backgroundColor: '#f7f7f7', padding: 14, borderRadius: 8 },
  label: { color: '#666', fontWeight: '600', marginTop: 8 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e6e6e6', borderRadius: 8, padding: 10, marginTop: 8 },
  primary: { marginTop: 12, backgroundColor: '#00A651', padding: 12, borderRadius: 8, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '700' },
  error: { marginTop: 8, color: '#b00020', fontWeight: '600' },
});
