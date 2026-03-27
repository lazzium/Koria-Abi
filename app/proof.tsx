import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ProofScreen() {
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
          <Text style={styles.headerTitle}>Validation du paiement</Text>
        </View>
        
        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.headerInfo}>
            <View style={styles.iconCircle}>
              <Ionicons name="chatbubble-ellipses" size={32} color="#14B8A6" />
            </View>
            <Text style={styles.title}>Confirmez votre dépôt</Text>
            <Text style={styles.subtitle}>
              Collez le SMS de confirmation MTN que vous avez reçu après le transfert
            </Text>
          </View>
          
          {/* SMS input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Message SMS</Text>
            <TextInput 
              style={styles.textArea}
              multiline
              textAlignVertical="top"
              placeholder="Collez le contenu du SMS ici..."
              placeholderTextColor="#9CA3AF"
              defaultValue="Vous avez envoyé 10200 FCFA au 97123456. Votre nouveau solde est de 45000 FCFA. ID: TXN789456123"
            />
          </View>
          
          {/* Or divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.dividerLine} />
          </View>
          
          {/* Auto detect */}
          <TouchableOpacity style={styles.autoDetectButton}>
            <Ionicons name="phone-portrait-outline" size={20} color="#6B7280" style={styles.autoDetectIcon} />
            <Text style={styles.autoDetectText}>Détection automatique du SMS</Text>
          </TouchableOpacity>
          
          {/* Info */}
          <View style={styles.infoCard}>
            <Ionicons name="checkmark-circle" size={20} color="#F59E0B" style={styles.infoIcon} />
            <Text style={styles.infoText}>
              Nous analysons le SMS pour vérifier que le paiement a bien été effectué au bon numéro et avec le bon montant.
            </Text>
          </View>
        </ScrollView>
        
        {/* Button */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.button}
            onPress={() => router.push('/tracking')}
          >
            <Text style={styles.buttonText}>Valider le paiement</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  headerInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 64,
    height: 64,
    backgroundColor: '#CCFBF1',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  textArea: {
    width: '100%',
    height: 128,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    fontSize: 14,
    color: '#374151',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginHorizontal: 16,
  },
  autoDetectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
  },
  autoDetectIcon: {
    marginRight: 12,
  },
  autoDetectText: {
    fontSize: 14,
    color: '#4B5563',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFBEB',
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
  },
  infoIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: '#B45309',
    lineHeight: 18,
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
