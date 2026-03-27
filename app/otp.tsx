import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { KoriaLogo } from '../components/KoriaLogo';

export default function OTPScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams();
  const code = ["3", "8", "7", ""];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="#374151" />
          </TouchableOpacity>
        </View>
        
        {/* Content */}
        <View style={styles.content}>
          <KoriaLogo size="lg" variant="light" containerStyle={styles.logo} />
          
          <Text style={styles.title}>Vérification OTP</Text>
          <Text style={styles.subtitle}>
            Entrez le code à 4 chiffres envoyé au <Text style={styles.highlight}>+229 97 45 67 89</Text>
          </Text>
          
          {/* OTP inputs */}
          <View style={styles.otpContainer}>
            {code.map((digit, index) => (
              <View 
                key={index} 
                style={[
                  styles.otpBox, 
                  digit ? styles.otpBoxActive : styles.otpBoxInactive
                ]}
              >
                <Text style={[
                  styles.otpDigit,
                  digit ? styles.otpDigitActive : styles.otpDigitInactive
                ]}>
                  {digit || "_"}
                </Text>
              </View>
            ))}
          </View>
          
          {/* Resend */}
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Vous n'avez pas reçu le code ?</Text>
            <TouchableOpacity>
              <Text style={styles.resendAction}>Renvoyer dans 00:45</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Button */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => router.replace({ pathname: '/success', params: { role } })}
          >
            <Text style={styles.buttonText}>Vérifier</Text>
          </TouchableOpacity>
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  logo: {
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 32,
    lineHeight: 20,
  },
  highlight: {
    fontWeight: '500',
    color: '#374151',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 32,
  },
  otpBox: {
    width: 64,
    height: 64,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    borderColor: '#14B8A6',
    backgroundColor: '#F0FDFA',
  },
  otpBoxInactive: {
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
  },
  otpDigit: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  otpDigitActive: {
    color: '#0F766E',
  },
  otpDigitInactive: {
    color: '#9CA3AF',
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  resendAction: {
    fontSize: 14,
    fontWeight: '500',
    color: '#14B8A6',
  },
  footer: {
    padding: 24,
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: '#14B8A6',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
