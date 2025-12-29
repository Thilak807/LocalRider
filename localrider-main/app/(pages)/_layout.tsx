
import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Pressable, useWindowDimensions } from 'react-native';

export default function Layout() {
  const router = useRouter();

  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const topOffset = isMobile ? 42 : 12; // push hamburger down on small screens

  const menuItems = [
    { key: 'home', label: 'Home', route: '/(pages)/home', icon: 'home-outline' },
    { key: 'profile', label: 'Profile', route: '/(pages)/driver/profile', icon: 'person-outline' },
    { key: 'earnings', label: 'Earnings', route: '/(pages)/driver/earnings', icon: 'cash-outline' },
    { key: 'trips', label: 'Trips', route: '/(pages)/driver/trips', icon: 'time-outline' },
    { key: 'wallet', label: 'Wallet / Payments', route: '/(pages)/driver/wallet', icon: 'wallet-outline' },
    { key: 'incentives', label: 'Incentives / Promotions', route: '/(pages)/driver/incentives', icon: 'gift-outline' },
    { key: 'vehicle', label: 'Vehicle', route: '/(pages)/driver/onboarding/vehicleDetails', icon: 'car-outline' },
    { key: 'documents', label: 'Documents', route: '/(pages)/driver/documents', icon: 'document-text-outline' },
    { key: 'account', label: 'Account', route: '/(pages)/driver/account', icon: 'settings-outline' },
    { key: 'settings', label: 'Settings', route: '/(pages)/driver/settings', icon: 'options-outline' },
    { key: 'help', label: 'Help / Support', route: '/(pages)/driver/help', icon: 'help-circle-outline' },
    { key: 'safety', label: 'Safety', route: '/(pages)/driver/safety', icon: 'shield-outline' },
    { key: 'logout', label: 'Logout', route: '/(pages)/driver/logout', icon: 'log-out-outline' },
  ];

  const [open, setOpen] = useState(false);

  return (
    <>
      <StatusBar style="dark" />

      <View style={styles.menuContainer}>
        <View style={styles.leftRow}>
          <TouchableOpacity onPress={() => setOpen(true)} style={[styles.hamburger, { marginTop: topOffset }] }>
            <Ionicons name="menu" size={22} color="#00A651" />
          </TouchableOpacity>
        </View>
        {/* Horizontal menu removed - all items are now in the drawer opened by the hamburger */}
      </View>

      {open && (
        <View style={styles.overlay} pointerEvents="box-none">
          <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />
          <View style={styles.drawer}>
            <View style={styles.drawerHeader}>
              <Text style={{ fontWeight: '700', fontSize: 16 }}>Menu</Text>
              <TouchableOpacity onPress={() => setOpen(false)}>
                <Ionicons name="close" size={20} color="#333" />
              </TouchableOpacity>
            </View>
            {menuItems.map((m) => (
              <TouchableOpacity key={m.key} style={styles.drawerItem} onPress={() => { setOpen(false); router.push(m.route); }}>
                <Ionicons name={m.icon as any} size={18} color="#00A651" />
                <Text style={styles.drawerText}>{m.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <Tabs
        screenOptions={{
          headerShown: false,
          // hide the bottom tab bar because we now have a top menu bar
          tabBarStyle: { display: 'none' },
        }}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="profile" />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  menuContainer: { backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee' },
  menuScroll: { paddingVertical: 10, paddingHorizontal: 12, alignItems: 'center', gap: 12 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f7fff7', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, marginRight: 8 },
  menuText: { marginLeft: 8, color: '#2d6a4f', fontWeight: '700' },
  leftRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 },
  hamburger: { padding: 8, borderRadius: 8, backgroundColor: '#f3fbf6' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 40 },
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.2)' },
  drawer: { position: 'absolute', top: 0, left: 0, width: 280, bottom: 0, backgroundColor: '#fff', padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
  drawerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  drawerItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  drawerText: { marginLeft: 10, color: '#333', fontWeight: '600' },
});


