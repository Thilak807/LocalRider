import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Status = 'online' | 'pause' | 'offline';

const STORAGE_KEY = 'driverAvailability';

export default function AvailabilityToggle({ onChange } : { onChange?: (s: Status) => void }) {
  const [status, setStatus] = React.useState<Status>('online');

  React.useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(STORAGE_KEY) as Status | null;
        if (raw) setStatus(raw);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const setAndPersist = (s: Status) => {
    setStatus(s);
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, s);
      }
    } catch (e) {
      // ignore
    }
    if (onChange) onChange(s);
  };

  return (
    <View style={styles.container} accessibilityRole="toolbar" accessibilityLabel="Availability">
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityState={{ selected: status === 'online' }}
        onPress={() => setAndPersist('online')}
        style={[styles.btn, status === 'online' && styles.active]}
      >
        <Text style={styles.text}>Online</Text>
      </TouchableOpacity>

      <TouchableOpacity
        accessibilityRole="button"
        accessibilityState={{ selected: status === 'pause' }}
        onPress={() => setAndPersist('pause')}
        style={[styles.btn, status === 'pause' && styles.active]}
      >
        <Text style={styles.text}>Pause</Text>
      </TouchableOpacity>

      <TouchableOpacity
        accessibilityRole="button"
        accessibilityState={{ selected: status === 'offline' }}
        onPress={() => setAndPersist('offline')}
        style={[styles.btn, status === 'offline' && styles.activeOffline]}
      >
        <Text style={styles.text}>Offline</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 8 },
  btn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, backgroundColor: '#f0f0f0' },
  active: { backgroundColor: '#DFF6E3' },
  activeOffline: { backgroundColor: '#F8D7DA' },
  text: { fontWeight: '600' },
});
