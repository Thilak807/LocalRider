import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function SocketStatus({ onReconnect } : { onReconnect?: () => void }) {
  const [online, setOnline] = React.useState<boolean>(true);

  React.useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    try {
      if (typeof window !== 'undefined') {
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        setOnline(navigator.onLine);
      }
    } catch (e) {
      setOnline(true);
    }

    return () => {
      try {
        if (typeof window !== 'undefined') {
          window.removeEventListener('online', handleOnline);
          window.removeEventListener('offline', handleOffline);
        }
      } catch (e) {}
    };
  }, []);

  return (
    <View style={styles.container} accessibilityRole="status">
      <View style={[styles.dot, online ? styles.green : styles.red]} />
      <Text style={styles.text}>{online ? 'Connected' : 'Offline'}</Text>
      {!online && (
        <TouchableOpacity style={styles.retry} onPress={() => onReconnect ? onReconnect() : console.log('reconnect')}>
          <Text style={{ color: '#007AFF' }}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 8, marginRight: 6 },
  green: { backgroundColor: '#2ecc71' },
  red: { backgroundColor: '#e74c3c' },
  text: { fontSize: 13, color: '#333', marginRight: 8 },
  retry: { padding: 6 },
});
