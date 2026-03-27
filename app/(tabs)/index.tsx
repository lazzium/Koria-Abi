import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import MapBackground, { MapToggle } from '../../components/MapBackground';

export default function AccueilScreen() {
  const router = useRouter();
  const [mapType, setMapType] = React.useState<'standard' | 'hybrid'>('standard');

  return (
    <View style={styles.container}>
      {/* Map Background (platform-aware) */}
      <MapBackground mapType={mapType} />

      {/* Map Type Toggle (only renders on native) */}
      <MapToggle 
        mapType={mapType} 
        onToggle={() => setMapType(prev => prev === 'standard' ? 'hybrid' : 'standard')} 
      />

      {/* Header (Overlayed) */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/sidebar')}>
          <Ionicons name="menu" size={24} color="#374151" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/notifications')}>
          <Ionicons name="notifications" size={24} color="#374151" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      {/* Location (Overlayed) */}
      <View style={styles.locationContainer}>
        <View style={styles.locationIconWrapper}>
          <Ionicons name="location" size={20} color="#14b8a6" />
        </View>
        <View style={styles.locationTextContainer}>
          <Text style={styles.locationTitle}>Votre position</Text>
          <Text style={styles.locationValue}>Cotonou, Quartier Akpakpa</Text>
        </View>
      </View>

      {/* Bottom Sheet (Overlayed) */}
      <View style={styles.bottomSheet}>
        <View style={styles.handleContainer}>
          <View style={styles.handle} />
        </View>
        <Text style={styles.sheetTitle}>Quelle opération aujourd'hui ?</Text>

        <View style={styles.actionGrid}>
          <TouchableOpacity 
            style={styles.actionCardPrimary}
            onPress={() => router.push('/mission-details')}
          >
            <Ionicons name="swap-horizontal" size={28} color="#14b8a6" style={styles.actionIconPrimary} />
            <Text style={styles.actionTextPrimary}>Transfert</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="archive" size={28} color="#6b7280" style={styles.actionIcon} />
            <Text style={styles.actionText}>Dépôt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="call" size={28} color="#6b7280" style={styles.actionIcon} />
            <Text style={styles.actionText}>Forfait</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.availabilityInfo}>
          <View style={styles.availabilityDot} />
          <Text style={styles.availabilityText}>3 agents disponibles autour de vous</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', padding: 16, marginTop: 40,
  },
  iconBtn: {
    width: 48, height: 48, backgroundColor: '#fff', borderRadius: 24,
    alignItems: 'center', justifyContent: 'center', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3
  },
  notificationDot: {
    position: 'absolute', top: 12, right: 12, width: 10, height: 10, backgroundColor: '#ef4444',
    borderRadius: 5, borderWidth: 2, borderColor: '#fff'
  },
  locationContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16,
    padding: 16, borderRadius: 16, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3
  },
  locationIconWrapper: {
    width: 40, height: 40, backgroundColor: '#ccfbf1', borderRadius: 20,
    alignItems: 'center', justifyContent: 'center', marginRight: 12
  },
  locationTextContainer: { flex: 1 },
  locationTitle: { fontSize: 12, color: '#6b7280' },
  locationValue: { fontSize: 14, fontWeight: '600', color: '#111827' },
  bottomSheet: {
    position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff',
    borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24,
    elevation: 20, shadowColor: '#000', shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.1, shadowRadius: 10
  },
  handleContainer: { alignItems: 'center', marginBottom: 16 },
  handle: { width: 48, height: 6, backgroundColor: '#d1d5db', borderRadius: 3 },
  sheetTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 20 },
  actionGrid: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  actionCardPrimary: {
    flex: 1, backgroundColor: '#f0fdfa', padding: 16, borderRadius: 16,
    alignItems: 'center', borderWidth: 2, borderColor: '#14b8a6',
  },
  actionCard: {
    flex: 1, backgroundColor: '#f9fafb', padding: 16, borderRadius: 16,
    alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb',
  },
  actionIconPrimary: { marginBottom: 8 },
  actionIcon: { marginBottom: 8 },
  actionTextPrimary: { fontSize: 12, fontWeight: '600', color: '#0f766e' },
  actionText: { fontSize: 12, fontWeight: '600', color: '#4b5563' },
  availabilityInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  availabilityDot: { width: 8, height: 8, backgroundColor: '#14b8a6', borderRadius: 4, marginRight: 8 },
  availabilityText: { fontSize: 14, color: '#6b7280' }
});
