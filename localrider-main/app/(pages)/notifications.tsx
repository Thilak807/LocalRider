import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

type Note = { id: string; title: string; body: string; type: string; read?: boolean };

const initial: Note[] = [
  { id: '1', title: 'New ride request', body: 'Pickup at MG Road in 2 mins', type: 'ride', read: false },
  { id: '2', title: 'Payout processed', body: '₹2,000 transferred to your bank', type: 'payment', read: false },
  { id: '3', title: 'Document expiring', body: 'Vehicle insurance expires in 7 days', type: 'doc', read: true },
  { id: '4', title: 'Incentive', body: 'Complete 10 trips to earn ₹500 bonus', type: 'incentive', read: false },
];

const Notifications = () => {
  const [items, setItems] = useState<Note[]>(initial);

  const markRead = (id: string) => setItems((s) => s.map((i) => (i.id === id ? { ...i, read: true } : i)));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Notifications</Text>

        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={[styles.note, item.read ? styles.read : styles.unread]} onPress={() => markRead(item.id)}>
              <View>
                <Text style={{ fontWeight: '700' }}>{item.title}</Text>
                <Text style={{ marginTop: 4 }}>{item.body}</Text>
              </View>
              <Text style={{ color: item.read ? '#888' : '#2d6a4f' }}>{item.read ? 'Read' : 'New'}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  note: { marginTop: 12, padding: 12, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  unread: { backgroundColor: '#eef8f0' },
  read: { backgroundColor: '#f7f7f7' },
});
