import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function MissionDetailsScreen() {
  const router = useRouter();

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
          <Text style={styles.headerTitle}>Détails du transfert</Text>
        </View>
        
        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressRow}>
            {[1, 2, 3, 4].map((step) => (
              <View key={step} style={styles.stepContainer}>
                <View style={[
                  styles.stepCircle,
                  step === 1 ? styles.stepCircleActive : styles.stepCircleInactive
                ]}>
                  <Text style={[
                    styles.stepText,
                    step === 1 ? styles.stepTextActive : styles.stepTextInactive
                  ]}>{step}</Text>
                </View>
                {step < 4 && <View style={[
                  styles.stepLine,
                  step < 1 ? styles.stepLineActive : styles.stepLineInactive
                ]} />}
              </View>
            ))}
          </View>
        </View>
        
        {/* Form */}
        <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
          {/* From network */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Réseau de départ</Text>
            <TouchableOpacity style={styles.selectButton}>
              <View style={styles.selectContent}>
                <View style={[styles.networkIcon, { backgroundColor: '#FBBF24' }]}>
                  <Text style={styles.networkIconText}>MTN</Text>
                </View>
                <Text style={styles.selectText}>MTN Mobile Money</Text>
              </View>
              <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
          
          {/* Arrow */}
          <View style={styles.arrowContainer}>
            <View style={styles.arrowCircle}>
              <Ionicons name="arrow-down" size={20} color="#14B8A6" />
            </View>
          </View>
          
          {/* To network */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Réseau d'arrivée</Text>
            <TouchableOpacity style={styles.selectButton}>
              <View style={styles.selectContent}>
                <View style={[styles.networkIcon, { backgroundColor: '#3B82F6' }]}>
                  <Text style={[styles.networkIconText, { color: '#ffffff' }]}>CEL</Text>
                </View>
                <Text style={styles.selectText}>Celtis Cash</Text>
              </View>
              <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
          
          {/* Amount */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Montant à transférer</Text>
            <View style={styles.inputBox}>
              <TextInput 
                style={styles.amountInput}
                placeholder="0"
                placeholderTextColor="#9CA3AF"
                defaultValue="10 000"
                keyboardType="numeric"
              />
              <Text style={styles.currencyText}>FCFA</Text>
            </View>
          </View>
          
          {/* Recipient */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Numéro du bénéficiaire</Text>
            <View style={styles.inputBox}>
              <Text style={styles.prefixText}>+229</Text>
              <TextInput 
                style={styles.phoneInput}
                placeholder="XX XX XX XX"
                placeholderTextColor="#9CA3AF"
                defaultValue="66 78 90 12"
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </ScrollView>
        
        {/* Button */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={() => router.push('/choose-agent')}
          >
            <Text style={styles.continueButtonText}>Continuer</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 12,
  },
  progressContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: '#14B8A6',
  },
  stepCircleInactive: {
    backgroundColor: '#F3F4F6',
  },
  stepText: {
    fontSize: 14,
    fontWeight: '500',
  },
  stepTextActive: {
    color: '#ffffff',
  },
  stepTextInactive: {
    color: '#9CA3AF',
  },
  stepLine: {
    width: 48,
    height: 4,
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: '#14B8A6',
  },
  stepLineInactive: {
    backgroundColor: '#E5E7EB',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  networkIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  networkIconText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
  },
  selectText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  arrowContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  arrowCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  amountInput: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    padding: 0,
  },
  currencyText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
  },
  prefixText: {
    fontSize: 18,
    color: '#6B7280',
    marginRight: 8,
  },
  phoneInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: '#111827',
    padding: 0,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  continueButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#14B8A6',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
