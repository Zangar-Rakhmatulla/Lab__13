import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function NotificationsScreen() {
  const notifications = [
    { id: '1', title: 'Жаңа хабарлама', time: '5 мин бұрын', icon: 'chatbubble-ellipses' },
    { id: '2', title: 'Жүйелік жаңарту', time: '1 сағ бұрын', icon: 'settings-outline' },
    { id: '3', title: 'Профиль қаралды', time: '3 сағ бұрын', icon: 'eye-outline' },
  ];

  return (
    <View style={styles.container}>
      <FlatList 
        data={notifications}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon as any} size={24} color="#6200ee" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  item: { flexDirection: 'row', padding: 15, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  iconCircle: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#F0E6FF', justifyContent: 'center', alignItems: 'center' },
  textContainer: { marginLeft: 15 },
  title: { fontSize: 16, fontWeight: '600', color: '#333' },
  time: { fontSize: 13, color: '#888', marginTop: 2 }
});