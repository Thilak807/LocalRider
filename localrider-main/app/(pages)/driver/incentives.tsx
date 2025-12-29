import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, Text, View } from "react-native";

export default function DriverIncentives() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.card}>
        <Text style={styles.title}>Incentives / Promotions</Text>
        <Text style={styles.body}>Current offers, trip targets, peak-hour bonuses, weekly challenges.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f8f7", padding: 16 },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 10, borderWidth: 1, borderColor: "#e4eee7" },
  title: { fontWeight: "800", fontSize: 18, color: "#1f3b2f", marginBottom: 6 },
  body: { color: "#4b6b54" },
});
