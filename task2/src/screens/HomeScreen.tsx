import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Экранның енін алу (дизайн әдемі шығу үшін)
const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  
  // Мәзір карточкасы компоненті
  const MenuButton = ({ title, icon, color, onPress, desc }: any) => (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <LinearGradient 
        colors={[color, color + 'CC']} 
        style={styles.iconBox}
      >
        <Ionicons name={icon} size={28} color="white" />
      </LinearGradient>
      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDesc}>{desc}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#CCC" />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} bounces={false}>
      {/* Жоғарғы Дизайн (Header) */}
      <LinearGradient 
        colors={['#6200ee', '#9c27b0']} 
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.welcomeText}>Сәлем, Заңғар! 👋</Text>
          <Text style={styles.subText}>Lab 13 тапсырмасына қош келдің</Text>
        </View>
      </LinearGradient>

      {/* Негізгі Мәзір */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Негізгі бөлімдер</Text>
        
        <MenuButton 
          title="Профиль" 
          desc="Жеке мәліметтерді көру"
          icon="person" 
          color="#4CAF50" 
          onPress={() => navigation.navigate('Profile', { userId: 'Zangar_2026' })}
        />

        <MenuButton 
          title="Баптаулар" 
          desc="Қосымшаны реттеу"
          icon="settings" 
          color="#FF9800" 
          onPress={() => navigation.navigate('Settings')}
        />

        <MenuButton 
          title="Хабарламалар" 
          desc="Жаңа жаңалықтарды оқу"
          icon="notifications" 
          color="#2196F3" 
          onPress={() => alert('Notifications жақында қосылады')}
        />
      </View>
    </ScrollView>
  );
}

// СТИЛЬДЕР БӨЛІМІ - ОСЫ ЖЕРДІ ӨЗГЕРТПЕҢІЗ
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerContent: {
    alignItems: 'flex-start',
  },
  welcomeText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginTop: 5,
  },
  content: {
    padding: 20,
    marginTop: -20, // Header-мен бірігіп тұру үшін
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    marginLeft: 5,
  },
  card: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
    // Көлеңке (Shadow) эффектері
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  iconBox: {
    width: 55,
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 15,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  cardDesc: {
    fontSize: 13,
    color: '#636E72',
    marginTop: 2,
  },
});