import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function MissionConfirmedScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerArea}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Mission Confirmée</Text>
            <View style={styles.headerIconContainer}>
              <Ionicons name="checkmark-circle" size={20} color="#ffffff" />
            </View>
          </View>
          
          {/* Agent info */}
          <View style={styles.agentInfoContainer}>
            <View style={styles.agentAvatar}>
              <Text style={styles.agentAvatarText}>M</Text>
            </View>
            <View style={styles.agentTextContainer}>
              <Text style={styles.agentName}>Agent Mathieu</Text>
              <Text style={styles.agentSubtitle}>A accepté votre mission</Text>
            </View>
          </View>
        </View>
        
        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Instructions card */}
          <View style={styles.instructionsCard}>
            <View style={styles.instructionRow}>
              <Ionicons name="alert-circle" size={20} color="#F59E0B" style={styles.instructionIcon} />
              <Text style={styles.instructionText}>
                Veuillez transférer le montant total au numéro MTN de l'agent ci-dessous :
              </Text>
            </View>
            
            {/* Amount */}
            <View style={styles.amountBox}>
              <Text style={styles.amountLabel}>Montant à envoyer</Text>
              <Text style={styles.amountValue}>10 200 FCFA</Text>
              <Text style={styles.amountDetails}>(10 000 FCFA + 200 FCFA frais)</Text>
            </View>
            
            {/* Phone number */}
            <View style={styles.phoneBox}>
              <View>
                <Text style={styles.phoneLabel}>Numéro MTN de l'agent</Text>
                <Text style={styles.phoneValue}>+229 97 12 34 56</Text>
              </View>
              <TouchableOpacity style={styles.copyButton}>
                <Ionicons name="copy-outline" size={20} color="#0D9488" />
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Actions */}
          <View style={styles.actionRow}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.cancelButton]}
              onPress={() => router.back()}
            >
              <Ionicons name="close" size={16} color="#4B5563" style={styles.actionButtonIcon} />
              <Text style={styles.cancelButtonText}>Annuler</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.actionButton, styles.callButton]}>
              <Ionicons name="call" size={16} color="#ffffff" style={styles.actionButtonIcon} />
              <Text style={styles.callButtonText}>Appeler</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        
        {/* Bottom button */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.doneButton}
            onPress={() => router.push('/proof')}
          >
            <Text style={styles.doneButtonText}>J'ai effectué le dépôt</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#14B8A6',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerArea: {
    backgroundColor: '#14B8A6',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 48,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  headerIconContainer: {
    width: 32,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  agentInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  agentAvatar: {
    width: 64,
    height: 64,
    backgroundColor: '#ffffff',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  agentAvatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#14B8A6',
  },
  agentTextContainer: {
    flex: 1,
  },
  agentName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  agentSubtitle: {
    fontSize: 14,
    color: '#CCFBF1',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -24,
  },
  instructionsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  instructionIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  amountBox: {
    backgroundColor: '#F0FDFA',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  amountLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  amountValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F766E',
  },
  amountDetails: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  phoneBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
  },
  phoneLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  phoneValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  copyButton: {
    width: 40,
    height: 40,
    backgroundColor: '#CCFBF1',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  actionButtonIcon: {
    marginRight: 8,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#ffffff',
  },
  cancelButtonText: {
    color: '#374151',
    fontWeight: '500',
  },
  callButton: {
    backgroundColor: '#14B8A6',
  },
  callButtonText: {
    color: '#ffffff',
    fontWeight: '500',
  },
  footer: {
    padding: 24,
  },
  doneButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#111827',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
