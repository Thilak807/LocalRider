
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import Splash from "./splash";

const Index = () => {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      router.replace("/(auth)/welcome");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  if (showSplash) {
    return <Splash />;
  }

  return <View style={{ flex: 1, backgroundColor: "#f6f8f7" }} />;
};

export default Index;
