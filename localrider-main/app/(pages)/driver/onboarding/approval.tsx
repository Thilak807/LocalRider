import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const Approval = () => {
  const router = useRouter();
  const [approved, setApproved] = useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Account Approval</Text>
        <View style={styles.card}>
          {approved ? (
            <>
              <Text style={{ color: '#00A651', fontWeight: '700' }}>Approved ✅</Text>
              <Text style={{ marginTop: 8, color: '#666' }}>You can now go online and start taking rides.</Text>
            </>
          ) : (
            <>
              <Text style={{ color: '#b00020', fontWeight: '700' }}>Rejected ❌</Text>
              <Text style={{ marginTop: 8, color: '#666' }}>Reason: Document mismatch. Please re-upload the correct details.</Text>
            </>
          )}
        </View>

        <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
          <TouchableOpacity style={[styles.secondary, { backgroundColor: '#eee' }]} onPress={() => setApproved(false)}>
            <Text style={{ color: '#333', fontWeight: '700' }}>Simulate Reject</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.primary} onPress={() => router.replace('/(pages)/driver/driverDashboard')}>
            <Text style={styles.primaryText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Approval;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700' },
  card: { marginTop: 12, backgroundColor: '#f7f7f7', padding: 14, borderRadius: 8 },
  primary: { backgroundColor: '#00A651', padding: 12, borderRadius: 8, alignItems: 'center', flex: 1 },
  primaryText: { color: '#fff', fontWeight: '700' },
  secondary: { padding: 12, borderRadius: 8, alignItems: 'center', flex: 1 },
});
