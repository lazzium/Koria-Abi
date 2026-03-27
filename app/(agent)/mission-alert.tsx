import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function MissionAlertScreen() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(30);
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ])
    ).start();

    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Animated header */}
      <View style={styles.header}>
        <Animated.View style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }] }]}>
          <Ionicons name="swap-horizontal" size={40} color="#0D9488" />
        </Animated.View>
      </View>
      
      {/* Alert content */}
      <View style={styles.content}>
        <View style={styles.alertCard}>
          <View style={styles.alertTitleRow}>
            <View style={styles.liveDot} />
            <Text style={styles.alertLabel}>NOUVELLE MISSION</Text>
          </View>
          <Text style={styles.missionTitle}>Transfert : 10.000F</Text>
          <Text style={styles.missionSub}>MTN → Celtis</Text>
        </View>
        
        {/* Mission details */}
        <View style={styles.detailsList}>
          <View style={styles.detailItem}>
            <View style={styles.detailIconWrapper}>
              <Ionicons name="cash" size={24} color="#0D9488" />
            </View>
            <View>
              <Text style={styles.detailLabel}>Commission estimée</Text>
              <Text style={styles.detailValue}>200F</Text>
            </View>
          </View>
          
          <View style={styles.detailItem}>
            <View style={styles.detailIconWrapper}>
              <Ionicons name="map" size={24} color="#0D9488" />
            </View>
            <View>
              <Text style={styles.detailLabel}>Distance</Text>
              <Text style={styles.detailValue}>500 mètres</Text>
            </View>
          </View>
          
          <View style={styles.detailItem}>
            <View style={[styles.detailIconWrapper, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="time" size={24} color="#F59E0B" />
            </View>
            <View>
              <Text style={styles.detailLabel}>Temps restant</Text>
              <Text style={styles.detailValue}>0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</Text>
            </View>
          </View>
        </View>
      </View>
      
      {/* Action buttons */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.declineBtn}
          onPress={() => router.back()}
        >
          <Ionicons name="close" size={24} color="#EF4444" style={{marginRight: 8}} />
          <Text style={styles.declineText}>Refuser</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.acceptBtn}
          onPress={() => router.push('/(agent)/liquidity-check')}
        >
          <Text style={styles.acceptText}>Accepter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    height: 300,
    backgroundColor: '#14B8A6',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  pulseCircle: {
    width: 100,
    height: 100,
    backgroundColor: '#ffffff',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 20, elevation: 10,
  },
  content: {
    flex: 1,
    padding: 24,
    marginTop: -40,
  },
  alertCard: {
    backgroundColor: '#F0FDF4',
    borderWidth: 2,
    borderColor: '#22C55E',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  alertTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  liveDot: {
    width: 8,
    height: 8,
    backgroundColor: '#22C55E',
    borderRadius: 4,
    marginRight: 8,
  },
  alertLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#22C55E',
  },
  missionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  missionSub: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  detailsList: {
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 20,
  },
  detailIconWrapper: {
    width: 48,
    height: 48,
    backgroundColor: '#CCFBF1',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    paddingBottom: 40,
    gap: 16,
  },
  declineBtn: {
    flex: 1,
    flexDirection: 'row',
    height: 64,
    borderWidth: 2,
    borderColor: '#EF4444',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineText: {
    color: '#EF4444',
    fontSize: 18,
    fontWeight: 'bold',
  },
  acceptBtn: {
    flex: 1,
    height: 64,
    backgroundColor: '#22C55E',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
