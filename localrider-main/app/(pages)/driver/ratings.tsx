import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const Ratings = () => {
  const data = {
    rating: 4.6,
    totalRatings: 1240,
    tipsReceived: 320,
    feedback: [
      { id: '1', by: 'Priya', text: 'Very friendly driver, on time.' },
      { id: '2', by: 'Amit', text: 'Good driving. Reached quickly.' },
      { id: '3', by: 'Sneha', text: 'Car was clean and comfortable.' },
    ],
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Ratings & Feedback</Text>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Driver rating</Text>
            <Text style={styles.summaryValue}>{data.rating} ⭐</Text>
            <Text style={styles.small}>({data.totalRatings} ratings)</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Tips received</Text>
            <Text style={styles.summaryValue}>₹{data.tipsReceived}</Text>
          </View>
        </View>

        <Text style={{ marginTop: 16, fontWeight: '700' }}>Recent feedback</Text>
        <FlatList
          data={data.feedback}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.feedbackItem}>
              <Text style={{ fontWeight: '700' }}>{item.by}</Text>
              <Text style={{ marginTop: 4 }}>{item.text}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default Ratings;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  summaryRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  summaryCard: { flex: 1, backgroundColor: '#f3f6f4', padding: 12, borderRadius: 8, alignItems: 'center' },
  summaryLabel: { color: '#666', fontWeight: '600' },
  summaryValue: { fontSize: 18, fontWeight: '700', marginTop: 6 },
  small: { color: '#666', marginTop: 4 },
  feedbackItem: { marginTop: 12, backgroundColor: '#fafafa', padding: 12, borderRadius: 8 },
});
