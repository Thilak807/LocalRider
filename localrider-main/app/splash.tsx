import React from "react";
import { View, Text } from "react-native";

export default function Splash() {
  return (
    <View style={{ flex: 1, backgroundColor: "#2d6a4f", justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "800", color: "#fff" }}>LocalToto</Text>
      <Text style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginTop: 8 }}>Doen Driver</Text>
    </View>
  );
}
