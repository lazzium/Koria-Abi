import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function WaitingDepositScreen() {
  const router = useRouter();
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Auto-navigate to execution after 4 seconds for simulation
    const timer = setTimeout(() => {
      router.push('/(agent)/execution');
    }, 4000);

    return () => clearTimeout(timer);
  }, [spinValue, router]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header content */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>En attente du dépôt</Text>
          <Text style={styles.headerSub}>Mission en cours</Text>
        </View>
        
        {/* Content */}
        <View style={styles.content}>
          <View style={styles.loaderContainer}>
            <View style={styles.loaderBackground}>
              <Animated.View style={[styles.spinner, { transform: [{ rotate: spin }] }]}>
                <Ionicons name="refresh" size={64} color="#0D9488" />
              </Animated.View>
            </View>
            <View style={styles.phoneBadge}>
              <Ionicons name="call" size={24} color="#0D9488" />
            </View>
          </View>
          
          <Text style={styles.title}>Veuillez patienter</Text>
          <Text style={styles.description}>
            Le client effectue le dépôt MTN sur votre numéro
          </Text>
          
          <View style={styles.numberBox}>
            <Text style={styles.boxLabel}>Votre numéro de réception</Text>
            <Text style={styles.boxNumber}>6X XX XX XX</Text>
          </View>
          
          <View style={styles.secureRow}>
            <Ionicons name="shield-checkmark" size={20} color="#9CA3AF" />
            <Text style={styles.secureText}>Transaction sécurisée par KORIA</Text>
          </View>
        </View>
        
        {/* Progress dots */}
        <View style={styles.footer}>
          <View style={styles.dotRow}>
            <View style={styles.dot} />
            <View style={[styles.dot, { opacity: 0.6 }]} />
            <View style={[styles.dot, { opacity: 0.3 }]} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#14B8A6' },
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    backgroundColor: '#14B8A6',
    paddingVertical: 32,
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
  headerSub: { fontSize: 14, color: '#CCFBF1', marginTop: 4 },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderContainer: {
    marginBottom: 40,
    position: 'relative',
  },
  loaderBackground: {
    width: 140,
    height: 140,
    backgroundColor: '#CCFBF1',
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: { width: 64, height: 64, alignItems: 'center', justifyContent: 'center' },
  phoneBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 48,
    height: 48,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  numberBox: {
    width: '100%',
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  boxLabel: { fontSize: 14, color: '#6B7280', marginBottom: 8 },
  boxNumber: { fontSize: 24, fontWeight: 'bold', color: '#111827', letterSpacing: 2 },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
  },
  secureText: { fontSize: 14, color: '#9CA3AF', marginLeft: 8 },
  footer: { paddingBottom: 64, alignItems: 'center' },
  dotRow: { flexDirection: 'row', gap: 8 },
  dot: { width: 12, height: 12, backgroundColor: '#14B8A6', borderRadius: 6 },
});
