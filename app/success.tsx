import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function SuccessScreen() {
  const router = useRouter();
  
  const features = [
    "Transferts inter-réseaux rapides",
    "Agents vérifiés près de vous",
    "Historique de vos transactions"
  ];

  const { role } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Success icon */}
        <View style={styles.iconContainerOuter}>
          <View style={styles.iconContainerInner}>
            <Ionicons name="thumbs-up" size={40} color="#ffffff" />
          </View>
        </View>
        
        <Text style={styles.title}>Compte créé !</Text>
        <Text style={styles.subtitle}>
          Votre compte a été créé avec succès. Vous pouvez maintenant utiliser KORIA pour vos opérations.
        </Text>
        
        {/* Features */}
        <View style={styles.featuresContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#14B8A6" style={styles.featureIcon} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => {
            if (role === 'agent') {
              router.replace('/(agent)');
            } else {
              router.replace('/(tabs)');
            }
          }}
        >
          <Text style={styles.buttonText}>Commencer</Text>
        </TouchableOpacity>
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconContainerOuter: {
    width: 112,
    height: 112,
    backgroundColor: '#CCFBF1',
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  iconContainerInner: {
    width: 80,
    height: 80,
    backgroundColor: '#14B8A6',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 20,
    marginBottom: 32,
  },
  featuresContainer: {
    width: '100%',
    marginBottom: 32,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F0FDFA',
    borderRadius: 12,
    marginBottom: 12,
  },
  featureIcon: {
    marginRight: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#374151',
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: '#14B8A6',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
