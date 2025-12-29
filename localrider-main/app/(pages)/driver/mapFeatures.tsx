import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Alert } from 'react-native';
// `expo-location` is native-only; import it dynamically to avoid web bundler errors

const MapFeatures = () => {
  const [location, setLocation] = useState<any | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<string>('unknown');

  useEffect(() => {
    (async () => {
      try {
        if (Platform.OS === 'web') {
          setPermissionStatus('web');
          return;
        }

        // Dynamically import to avoid bundling native-only module on web
        const Location = await import('expo-location');
        const { status } = await Location.requestForegroundPermissionsAsync();
        setPermissionStatus(status);
        if (status !== 'granted') {
          Alert.alert('Permission required', 'Location permission is required for map features.');
          return;
        }

        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        setLocation(loc);
      } catch (e) {
        console.warn('location error', e);
      }
    })();
  }, []);

  const simulateOptimizedRoute = () => {
    // Placeholder — in real app call routing API (Google Maps / OSRM)
    Alert.alert('Route', 'Optimized route suggested (placeholder).');
  };

  const correctPickupPin = () => {
    Alert.alert('Pickup pin', 'Pickup pin correction saved (placeholder).');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Map & Navigation</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Permission</Text>
          <Text style={styles.value}>{permissionStatus}</Text>

          <Text style={[styles.label, { marginTop: 8 }]}>Current coordinates</Text>
          <Text style={styles.value}>{location ? `${location.coords.latitude.toFixed(5)}, ${location.coords.longitude.toFixed(5)}` : 'Unknown'}</Text>
        </View>

        <View style={{ marginTop: 12 }}>
          <TouchableOpacity style={styles.btn} onPress={simulateOptimizedRoute}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Suggest Optimized Route</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, { marginTop: 8, backgroundColor: '#6b6b6b' }]} onPress={correctPickupPin}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Correct Pickup Pin</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default MapFeatures;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  card: { marginTop: 12, backgroundColor: '#f7f7f7', padding: 12, borderRadius: 8 },
  label: { color: '#666', fontWeight: '600' },
  value: { fontSize: 16, fontWeight: '700', marginTop: 4 },
  btn: { marginTop: 8, backgroundColor: '#00A651', padding: 12, borderRadius: 8, alignItems: 'center' },
});
