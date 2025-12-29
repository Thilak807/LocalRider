import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const VehicleDetails = () => {
  const router = useRouter();
  const [type, setType] = useState('Auto');
  const [number, setNumber] = useState('');
  const [fuel, setFuel] = useState('Petrol');

  const canContinue = type && number.length >= 6 && fuel;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Vehicle Details</Text>

        <Text style={styles.label}>Vehicle type</Text>
        <TextInput style={styles.input} value={type} onChangeText={setType} placeholder="Auto / Bike / Cab / SUV" />

        <Text style={styles.label}>Vehicle number</Text>
        <TextInput style={styles.input} value={number} onChangeText={setNumber} placeholder="e.g. KA 01 AB 1234" />

        <Text style={styles.label}>Fuel type</Text>
        <TextInput style={styles.input} value={fuel} onChangeText={setFuel} placeholder="Petrol / Diesel / EV" />

        <TouchableOpacity
          style={[styles.primary, { opacity: canContinue ? 1 : 0.6 }]}
          disabled={!canContinue}
          onPress={() => router.push('/(pages)/driver/onboarding/verification')}
        >
          <Text style={styles.primaryText}>Submit & Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default VehicleDetails;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700' },
  label: { color: '#666', fontWeight: '600', marginTop: 12 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e6e6e6', borderRadius: 8, padding: 10, marginTop: 8 },
  primary: { marginTop: 18, backgroundColor: '#00A651', padding: 12, borderRadius: 8, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '700' },
});
