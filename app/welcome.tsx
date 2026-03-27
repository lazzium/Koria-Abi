import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../components/KoriaLogo';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header illustration */}
        <View style={styles.header}>
          <View style={styles.illustrationContainer}>
            <View style={styles.circle}>
              <KoriaLogo size="lg" variant="light" />
            </View>
            <View style={[styles.decor, { top: 16, right: 16, width: 32, height: 32, backgroundColor: '#99F6E4', opacity: 0.6 }]} />
            <View style={[styles.decor, { bottom: 32, left: 8, width: 24, height: 24, backgroundColor: '#5EEAD4', opacity: 0.4 }]} />
            <View style={[styles.decor, { top: 48, left: 32, width: 16, height: 16, backgroundColor: '#2DD4BF', opacity: 0.5 }]} />
          </View>
          
          <Text style={styles.title}>Bienvenue sur KORIA</Text>
          <Text style={styles.description}>
            Transférez de l'argent facilement entre tous les réseaux mobiles avec l'aide d'agents près de chez vous.
          </Text>
        </View>
        
        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => router.push('/phone-input')}
          >
            <Ionicons name="call" size={20} color="#ffffff" style={styles.buttonIcon} />
            <Text style={styles.buttonText}>Continuer avec mon numéro</Text>
          </TouchableOpacity>
          
          <Text style={styles.terms}>
            En continuant, vous acceptez nos{' '}
            <Text style={styles.termsLinks}>Conditions d'utilisation</Text> et notre{' '}
            <Text style={styles.termsLinks}>Politique de confidentialité</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flex: 1,
    backgroundColor: '#F0FDFA', // gradient top teal-50 equivalent
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  illustrationContainer: {
    width: 192,
    height: 192,
    position: 'relative',
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 128,
    height: 128,
    backgroundColor: '#CCFBF1', // teal-100
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  decor: {
    position: 'absolute',
    borderRadius: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },
  actions: {
    padding: 24,
    marginTop: 'auto',
  },
  button: {
    flexDirection: 'row',
    width: '100%',
    height: 56,
    backgroundColor: '#14B8A6', // teal-500
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  terms: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9CA3AF',
    paddingHorizontal: 16,
    lineHeight: 18,
  },
  termsLinks: {
    color: '#14B8A6',
  }
});
