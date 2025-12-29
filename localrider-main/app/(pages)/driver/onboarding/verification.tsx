import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const Verification = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Background Verification</Text>
        <View style={styles.card}>
          <Text style={{ color: '#00A651', fontWeight: '700' }}>Status: Under Review</Text>
          <Text style={{ marginTop: 8, color: '#666' }}>Your documents are being verified. This usually takes a few hours.</Text>
        </View>

        <TouchableOpacity style={styles.primary} onPress={() => router.push('/(pages)/driver/onboarding/approval')}>
          <Text style={styles.primaryText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Verification;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700' },
  card: { marginTop: 12, backgroundColor: '#eef8f0', padding: 14, borderRadius: 8 },
  primary: { marginTop: 18, backgroundColor: '#00A651', padding: 12, borderRadius: 8, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '700' },
});
