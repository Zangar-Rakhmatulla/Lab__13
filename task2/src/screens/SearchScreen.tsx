import React from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput placeholder="Іздеу..." style={styles.input} placeholderTextColor="#888" />
      </View>
      <View style={styles.center}>
        <Ionicons name="search-outline" size={100} color="#E0E0E0" />
        <Text style={styles.hint}>Мұнда іздеу нәтижелері шығады</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', paddingHorizontal: 20 },
  searchBar: { flexDirection: 'row', backgroundColor: '#F5F7FA', padding: 12, borderRadius: 15, alignItems: 'center', marginTop: 15 },
  input: { marginLeft: 10, flex: 1, fontSize: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  hint: { color: '#AAA', marginTop: 10, fontSize: 16 }
});