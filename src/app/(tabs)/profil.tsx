import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function ProfilScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>MA</Text>
        </View>
        <Text style={styles.name}>Marwa Al Mutawakil</Text>
        <Text style={styles.email}>mahasiswastikom@kampus.ac.id</Text>
        <Text style={styles.bio}>Pecinta kuliner Nusantara & Developer React Native</Text>
      </View>

      <View style={styles.menuBox}>
        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Pengaturan', 'Fitur pengaturan akun.')}>
          <Text style={styles.menuText}>⚙️ Pengaturan Akun</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Tentang Aplikasi', 'RasaNusantara v1.0 - Tugas Pemrograman Visual PTM 7')}>
          <Text style={styles.menuText}>ℹ️ Informasi Aplikasi</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 16 },
  profileCard: { backgroundColor: '#FFF', padding: 24, borderRadius: 12, alignItems: 'center', marginBottom: 20, elevation: 2 },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#FF6B00', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  name: { fontSize: 20, fontWeight: 'bold' },
  email: { fontSize: 14, color: '#666', marginVertical: 4 },
  bio: { fontSize: 13, color: '#888', textAlign: 'center', marginTop: 4 },
  menuBox: { backgroundColor: '#FFF', borderRadius: 12, elevation: 2 },
  menuItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  menuText: { fontSize: 16, color: '#333' },
});