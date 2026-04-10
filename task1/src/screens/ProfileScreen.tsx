import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ route }: any) {
  const { userId } = route.params;

  return (
    <View style={styles.container}>
      {/* Аватар орнына иконка немесе шеңбер */}
      <View style={styles.avatarContainer}>
        <Ionicons name="person-circle" size={100} color="#6200ee" />
        <Text style={styles.userName}>Рахматулла Заңғар</Text>
        <Text style={styles.userStatus}>Student / Developer</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Ionicons name="id-card-outline" size={24} color="#555" />
          <Text style={styles.infoText}>ID: {userId}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="mail-outline" size={24} color="#555" />
          <Text style={styles.infoText}>zangar@example.com</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={24} color="#555" />
          <Text style={styles.infoText}>Almaty, Kazakhstan</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', alignItems: 'center', padding: 20 },
  avatarContainer: { alignItems: 'center', marginBottom: 30, marginTop: 20 },
  userName: { fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  userStatus: { fontSize: 16, color: 'gray' },
  infoCard: { backgroundColor: '#fff', width: '100%', borderRadius: 15, padding: 20, elevation: 3 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  infoText: { fontSize: 16, marginLeft: 15, color: '#333' }
});