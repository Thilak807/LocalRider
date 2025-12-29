import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';

const Profile = () => {
  const [name, setName] = useState('Ravi Kumar');
  const [vehicle, setVehicle] = useState('Tata Ace - KA01AB1234');
  const [bank, setBank] = useState('HDFC ****1234');
  const [language, setLanguage] = useState('English');

  const save = () => {
    Alert.alert('Saved', 'Profile changes saved (placeholder)');
  };

  const uploadPhoto = () => {
    Alert.alert('Photo', 'Upload photo (placeholder)');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Profile Management</Text>

        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Vehicle</Text>
        <TextInput style={styles.input} value={vehicle} onChangeText={setVehicle} />

        <Text style={styles.label}>Bank details</Text>
        <TextInput style={styles.input} value={bank} onChangeText={setBank} />

        <Text style={styles.label}>Language</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          {['English', 'Kannada', 'Hindi'].map((l) => (
            <TouchableOpacity key={l} style={[styles.langBtn, language === l && styles.langActive]} onPress={() => setLanguage(l)}>
              <Text style={{ fontWeight: language === l ? '700' : '600' }}>{l}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginTop: 12 }}>
          <TouchableOpacity style={styles.photoBtn} onPress={uploadPhoto}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Upload Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.saveBtn} onPress={save}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: '700' },
  label: { marginTop: 12, color: '#666', fontWeight: '600' },
  input: { marginTop: 8, padding: 10, borderRadius: 8, backgroundColor: '#f3f6f4' },
  langBtn: { padding: 8, backgroundColor: '#f0f0f0', borderRadius: 8 },
  langActive: { backgroundColor: '#dff0e0' },
  photoBtn: { marginTop: 12, padding: 12, backgroundColor: '#6bbf59', borderRadius: 8, alignItems: 'center' },
  saveBtn: { marginTop: 8, padding: 12, backgroundColor: '#2d6a4f', borderRadius: 8, alignItems: 'center' },
});

