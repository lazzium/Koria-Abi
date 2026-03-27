import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../components/KoriaLogo';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    // Navigate to welcome screen after 2.5 seconds
    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 2500);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <KoriaLogo size="xl" variant="white" containerStyle={styles.logo} />
      <Text style={styles.title}>KORIA</Text>
      <Text style={styles.subtitle}>Transfert facile, partout</Text>
      
      <View style={styles.loaderContainer}>
        {/* Simple loader simulation */}
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#14B8A6', // teal-500
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: '#CCFBF1', // teal-100
  },
  loaderContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    opacity: 0.8,
  }
});
