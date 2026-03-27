import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../../components/KoriaLogo';

export default function AgentHomeScreen() {
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Map Area */}
        <View style={styles.mapArea}>
          {/* Fake map implementation */}
          <View style={styles.mapGridLineH1} />
          <View style={styles.mapGridLineH2} />
          <View style={styles.mapGridLineV1} />
          <View style={styles.mapGridLineV2} />
          
          <View style={styles.road1} />
          <View style={styles.road2} />

          {/* Header over map */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.menuButton} onPress={() => router.push('/(agent)/sidebar')}>
              <Ionicons name="menu" size={24} color="#111827" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.statusToggle, isOnline ? styles.statusOnline : styles.statusOffline]}
              onPress={() => {
                setIsOnline(!isOnline);
                if (!isOnline) {
                  // Simulate receiving a mission when going online
                  setTimeout(() => {
                    router.push('/(agent)/mission-alert');
                  }, 1500);
                }
              }}
            >
              <View style={[styles.statusDot, isOnline ? styles.statusDotOnline : styles.statusDotOffline]} />
              <Text style={styles.statusText}>{isOnline ? 'EN LIGNE' : 'HORS LIGNE'}</Text>
            </TouchableOpacity>

            <View style={styles.logoContainer}>
              <KoriaLogo size="sm" variant="light" containerStyle={{width: 48, height: 48}} />
            </View>
          </View>

          {/* Location Marker */}
          <View style={styles.markerContainer}>
            <View style={styles.markerCircle}>
              <Ionicons name="location" size={28} color="#ffffff" />
            </View>
            <View style={styles.markerShadow} />
          </View>

          {/* Status Message */}
          {!isOnline && (
            <View style={styles.offlineBox}>
              <Text style={styles.offlineText}>Passez en ligne pour recevoir des missions</Text>
            </View>
          )}
        </View>

        {/* Bottom Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Text style={styles.statsTitle}>Résumé du jour</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>Voir tout</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <View style={styles.statIconRow}>
                <Ionicons name="trending-up" size={20} color="#0D9488" />
                <Text style={styles.statLabel}>Gains</Text>
              </View>
              <Text style={styles.statValue}>3.500 F</Text>
              <Text style={styles.statSub}>+12% vs hier</Text>
            </View>

            <View style={styles.statBoxAlt}>
              <View style={styles.statIconRow}>
                <Ionicons name="star" size={20} color="#F59E0B" />
                <Text style={styles.statLabel}>Note</Text>
              </View>
              <Text style={styles.statValueAlt}>4.8</Text>
              <Text style={styles.statSub}>15 avis</Text>
            </View>
          </View>

        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#CCFBF1' },
  container: { flex: 1, backgroundColor: '#CCFBF1' },
  mapArea: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#CCFBF1',
  },
  mapGridLineH1: { position: 'absolute', top: '30%', width: '100%', height: 1, backgroundColor: 'rgba(0,0,0,0.05)' },
  mapGridLineH2: { position: 'absolute', top: '60%', width: '100%', height: 1, backgroundColor: 'rgba(0,0,0,0.05)' },
  mapGridLineV1: { position: 'absolute', left: '30%', height: '100%', width: 1, backgroundColor: 'rgba(0,0,0,0.05)' },
  mapGridLineV2: { position: 'absolute', left: '70%', height: '100%', width: 1, backgroundColor: 'rgba(0,0,0,0.05)' },
  road1: { position: 'absolute', top: '35%', left: -50, right: -50, height: 32, backgroundColor: 'rgba(255,255,255,0.4)', transform: [{rotate: '-15deg'}] },
  road2: { position: 'absolute', top: '55%', left: -50, right: -50, height: 24, backgroundColor: 'rgba(255,255,255,0.4)', transform: [{rotate: '10deg'}] },
  
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 16,
    zIndex: 10,
  },
  menuButton: {
    width: 48,
    height: 48,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  statusToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  statusOnline: { backgroundColor: '#22C55E' },
  statusOffline: { backgroundColor: '#EF4444' },
  statusDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  statusDotOnline: { backgroundColor: '#ffffff' },
  statusDotOffline: { backgroundColor: 'rgba(255,255,255,0.7)' },
  statusText: { color: '#ffffff', fontWeight: 'bold', fontSize: 12 },
  logoContainer: {
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  markerContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -28,
    marginTop: -28,
    alignItems: 'center',
  },
  markerCircle: {
    width: 56,
    height: 56,
    backgroundColor: '#14B8A6',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#14B8A6', shadowOpacity: 0.4, shadowRadius: 10, elevation: 8,
  },
  markerShadow: {
    width: 16,
    height: 16,
    backgroundColor: '#0F766E',
    borderRadius: 8,
    marginTop: -4,
  },
  offlineBox: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  offlineText: {
    textAlign: 'center',
    color: '#111827',
    fontWeight: '500',
  },
  statsCard: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: 40,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 20, shadowOffset: { width: 0, height: -10 }, elevation: 20,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0D9488',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#CCFBF1',
    borderRadius: 16,
    padding: 16,
  },
  statBoxAlt: {
    flex: 1,
    backgroundColor: '#FEF3C7', // amber-100
    borderRadius: 16,
    padding: 16,
  },
  statIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0D9488',
  },
  statValueAlt: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  statSub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});
