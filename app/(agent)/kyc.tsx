import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function KYCScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Vérification KYC</Text>
        </View>
        
        {/* Progress bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressRow}>
            <View style={[styles.progressStep, styles.stepActive]} />
            <View style={[styles.progressStep, styles.stepActive]} />
            <View style={styles.progressStep} />
          </View>
          <Text style={styles.stepText}>Étape 2 sur 3</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Soumission des documents</Text>
          <Text style={styles.subtitle}>Veuillez fournir vos informations et documents d'identité</Text>
          
          {/* Form */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nom complet</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="person" size={20} color="#9CA3AF" style={styles.inputIcon} />
                <TextInput style={styles.input} placeholder="Entrez votre nom" />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nom du Kiosque</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="storefront" size={20} color="#9CA3AF" style={styles.inputIcon} />
                <TextInput style={styles.input} placeholder="Nom de votre point de vente" />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Carte d'Identité (CNI)</Text>
              <TouchableOpacity style={styles.uploadAreaActive}>
                <Ionicons name="camera" size={32} color="#0D9488" />
                <Text style={styles.uploadTextActive}>Prendre une photo</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Preuve d'activité (Patente/RCCM)</Text>
              <TouchableOpacity style={styles.uploadArea}>
                <Ionicons name="document-text" size={32} color="#9CA3AF" />
                <Text style={styles.uploadText}>Ajouter un document</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Footer button */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.submitBtn}
            onPress={() => router.replace('/(agent)')}
          >
            <Text style={styles.submitBtnText}>Soumettre pour validation</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  progressContainer: { paddingHorizontal: 24, paddingVertical: 8 },
  progressRow: { flexDirection: 'row', gap: 8 },
  progressStep: { flex: 1, height: 6, borderRadius: 3, backgroundColor: '#E5E7EB' },
  stepActive: { backgroundColor: '#14B8A6' },
  stepText: { fontSize: 12, color: '#9CA3AF', marginTop: 8 },
  content: { flex: 1 },
  contentContainer: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 24 },
  form: { gap: 20 },
  inputGroup: { gap: 8 },
  label: { fontSize: 14, fontWeight: '500', color: '#374151' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, fontSize: 16, color: '#111827' },
  uploadAreaActive: {
    height: 120,
    backgroundColor: '#F0FDFA',
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#14B8A6',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadTextActive: { color: '#0D9488', fontWeight: 'bold' },
  uploadArea: {
    height: 120,
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  uploadText: { color: '#9CA3AF' },
  footer: { padding: 24, paddingBottom: 40, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  submitBtn: {
    height: 56,
    backgroundColor: '#14B8A6',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },
});
