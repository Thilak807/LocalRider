import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const Safety = () => {
  const [sharing, setSharing] = useState(false);

  const sos = () => {
    // In real app: trigger backend + calls + share location
    Alert.alert('SOS', 'Emergency SOS triggered. Authorities notified (placeholder)');
  };

  const toggleShare = () => {
    setSharing((s) => !s);
    Alert.alert('Share Trip', sharing ? 'Stopped sharing trip' : 'Started sharing trip with trusted contact (placeholder)');
  };

  const cancelWithReason = (r: string) => {
    Alert.alert('Cancelled', `Cancelled ride: ${r}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Safety & Security</Text>

        <TouchableOpacity style={styles.sosBtn} onPress={sos}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18 }}>SOS</Text>
        </TouchableOpacity>

        <View style={{ marginTop: 16 }}>
          <TouchableOpacity style={styles.toggleBtn} onPress={toggleShare}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>{sharing ? 'Stop Sharing Live Trip' : 'Share Live Trip'}</Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginTop: 20 }}>
          <Text style={{ fontWeight: '700' }}>Customer verification</Text>
          <View style={styles.badge}>
            <Text style={{ color: '#2d6a4f', fontWeight: '700' }}>Verified</Text>
          </View>
        </View>

        <View style={{ marginTop: 20 }}>
          <Text style={{ fontWeight: '700' }}>Cancel ride (log reason)</Text>
          {['Rider no-show', 'Wrong pickup', 'Safety concern', 'Other'].map((r) => (
            <TouchableOpacity key={r} style={styles.reasonBtn} onPress={() => cancelWithReason(r)}>
              <Text>{r}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Safety;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  sosBtn: { marginTop: 12, backgroundColor: '#d9534f', padding: 16, borderRadius: 12, alignItems: 'center' },
  toggleBtn: { backgroundColor: '#2d6a4f', padding: 12, borderRadius: 8, alignItems: 'center' },
  badge: { marginTop: 8, padding: 8, backgroundColor: '#eef8f0', borderRadius: 8, width: 90, alignItems: 'center' },
  reasonBtn: { marginTop: 8, padding: 10, backgroundColor: '#f5f5f5', borderRadius: 8 },
});
