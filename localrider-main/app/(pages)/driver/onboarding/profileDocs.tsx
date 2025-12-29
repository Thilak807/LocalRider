import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const ProfileDocs = () => {
  const router = useRouter();
  const [docs, setDocs] = useState({
    photo: false,
    dl: false,
    rc: false,
    insurance: false,
    id: false,
    bank: false,
  });

  const toggle = (key: keyof typeof docs) => setDocs((d) => ({ ...d, [key]: !d[key] }));
  const allDone = Object.values(docs).every(Boolean);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Profile & Documents</Text>
        <Text style={{ color: '#666', marginTop: 6 }}>Upload or mark as done (demo).</Text>

        <View style={styles.list}>
          {[
            { key: 'photo', label: 'Profile Photo' },
            { key: 'dl', label: 'Driving License' },
            { key: 'rc', label: 'RC (Vehicle Registration)' },
            { key: 'insurance', label: 'Insurance' },
            { key: 'id', label: 'Aadhaar / PAN' },
            { key: 'bank', label: 'Bank details' },
          ].map((item) => (
            <TouchableOpacity key={item.key} style={styles.row} onPress={() => toggle(item.key as any)}>
              <Text style={styles.rowText}>{item.label}</Text>
              <View style={[styles.badge, { backgroundColor: docs[item.key as keyof typeof docs] ? '#00A651' : '#ccc' }]}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>{docs[item.key as keyof typeof docs] ? 'Done' : 'Pending'}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.primary, { opacity: allDone ? 1 : 0.6 }]}
          disabled={!allDone}
          onPress={() => router.push('/(pages)/driver/onboarding/vehicleDetails')}
        >
          <Text style={styles.primaryText}>Continue to Vehicle Details</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ProfileDocs;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700' },
  list: { marginTop: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f7f7f7', padding: 12, borderRadius: 8, marginBottom: 8 },
  rowText: { fontWeight: '600' },
  badge: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8 },
  primary: { marginTop: 18, backgroundColor: '#00A651', padding: 12, borderRadius: 8, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '700' },
});
