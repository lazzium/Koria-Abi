import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function MissionSuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Simple confetti mockup with decorations */}
        <View style={[styles.confetti, { top: '10%', left: '15%', backgroundColor: '#FFD700' }]} />
        <View style={[styles.confetti, { top: '25%', right: '20%', backgroundColor: '#FF6B6B' }]} />
        <View style={[styles.confetti, { top: '40%', left: '25%', backgroundColor: '#ffffff' }]} />
        <View style={[styles.confetti, { bottom: '30%', right: '10%', backgroundColor: '#4ECDC4' }]} />

        <View style={styles.centerContent}>
          <View style={styles.iconCircle}>
            <Ionicons name="gift" size={56} color="#22C55E" />
          </View>
          
          <Text style={styles.title}>Bravo !</Text>
          <Text style={styles.subtitle}>Mission accomplie avec succès</Text>
          
          {/* Earnings Card */}
          <View style={styles.earningsCard}>
            <View style={styles.earningsHeader}>
              <Ionicons name="trending-up" size={24} color="#ffffff" />
              <Text style={styles.earningsLabel}>Commission gagnée</Text>
            </View>
            <Text style={styles.earningsValue}>+200F</Text>
          </View>
          
          {/* Stats grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Missions aujourd'hui</Text>
              <Text style={styles.statNumber}>12</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Gains totaux</Text>
              <Text style={styles.statNumber}>3.700F</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.homeBtn}
            onPress={() => router.replace('/(agent)')}
          >
            <Ionicons name="home" size={20} color="#0D9488" style={{marginRight: 8}} />
            <Text style={styles.homeBtnText}>Retour à l'accueil</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#22C55E' },
  container: {
    flex: 1,
    backgroundColor: '#22C55E', // Fallback
    // Gradient is usually better but using plain color for now
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  confetti: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    opacity: 0.6,
  },
  centerContent: {
    alignItems: 'center',
    width: '100%',
  },
  iconCircle: {
    width: 112,
    height: 112,
    backgroundColor: '#ffffff',
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 20, elevation: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 32,
  },
  earningsCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  earningsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  earningsLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
  },
  earningsValue: {
    color: '#ffffff',
    fontSize: 40,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    width: '100%',
    gap: 16,
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 16,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginBottom: 4,
  },
  statNumber: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  homeBtn: {
    width: '100%',
    height: 64,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  homeBtnText: {
    color: '#0D9488',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
