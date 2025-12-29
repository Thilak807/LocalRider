import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const Documents = () => {
  const docs = [
    { id: 'rc', name: 'Registration Certificate', status: 'Approved', expiry: daysFromNow(120) },
    { id: 'ins', name: 'Insurance', status: 'Pending', expiry: daysFromNow(10) },
    { id: 'dl', name: "Driver's Licence", status: 'Approved', expiry: daysFromNow(400) },
  ];

  function daysFromNow(days: number) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString();
  }

  const daysLeftText = (isoDate: string) => {
    const diff = Math.ceil((new Date(isoDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (diff < 0) return 'Expired';
    if (diff === 0) return 'Expires today';
    return `${diff} day${diff > 1 ? 's' : ''}`;
  };

  const upload = (id: string) => {
    Alert.alert('Upload', `Upload / Re-upload for ${id} (placeholder)`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Your Documents</Text>

        {docs.map((d) => (
          <View key={d.id} style={styles.docRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.docName}>{d.name}</Text>
              <Text style={styles.docMeta}>Status: {d.status} • Expires in: {daysLeftText(d.expiry)}</Text>
            </View>

            <TouchableOpacity style={styles.uploadBtn} onPress={() => upload(d.id)}>
              <Text style={{ color: '#fff', fontWeight: '700' }}>{d.status === 'Approved' ? 'Re-upload' : 'Upload'}</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};

export default Documents;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  docRow: { marginTop: 12, padding: 12, backgroundColor: '#f7f7f7', borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 12 },
  docName: { fontWeight: '700' },
  docMeta: { marginTop: 6, color: '#666' },
  uploadBtn: { padding: 10, backgroundColor: '#00A651', borderRadius: 8, alignItems: 'center' },
});
