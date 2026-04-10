import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const SettingItem = ({ icon, title, value, onValueChange, isSwitch }: any) => (
    <View style={styles.item}>
      <View style={styles.itemLeft}>
        <Ionicons name={icon} size={24} color="#6200ee" />
        <Text style={styles.itemTitle}>{title}</Text>
      </View>
      {isSwitch ? (
        <Switch value={value} onValueChange={onValueChange} />
      ) : (
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Жалпы баптаулар</Text>
      <View style={styles.card}>
        <SettingItem 
          icon="moon-outline" 
          title="Түнгі режим" 
          isSwitch 
          value={isDarkMode} 
          onValueChange={setIsDarkMode} 
        />
        <SettingItem 
          icon="notifications-outline" 
          title="Хабарландырулар" 
          isSwitch 
          value={notifications} 
          onValueChange={setNotifications} 
        />
      </View>

      <Text style={styles.sectionTitle}>Аккаунт</Text>
      <View style={styles.card}>
        <TouchableOpacity><SettingItem icon="lock-closed-outline" title="Құпия сөзді өзгерту" /></TouchableOpacity>
        <TouchableOpacity><SettingItem icon="language-outline" title="Тілді таңдау" /></TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Шығу</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  sectionTitle: { fontSize: 14, color: 'gray', fontWeight: 'bold', marginBottom: 10, marginTop: 20, textTransform: 'uppercase' },
  card: { backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', marginBottom: 10 },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  itemTitle: { fontSize: 16, marginLeft: 15 },
  logoutBtn: { marginTop: 30, backgroundColor: '#ff3b30', padding: 15, borderRadius: 10, alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});