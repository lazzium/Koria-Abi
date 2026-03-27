import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../../components/KoriaLogo';

export default function LiquidityCheckScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.modalCard}>
          <View style={styles.iconWrapper}>
            <Ionicons name="warning" size={48} color="#F59E0B" />
          </View>
          
          <Text style={styles.title}>Confirmation de Liquidité</Text>
          
          <Text style={styles.description}>
            Avez-vous au moins <Text style={styles.boldTeal}>10.000F</Text> de liquidité sur votre compte <Text style={styles.bold}>Celtis</Text> actuellement ?
          </Text>
          
          <View style={styles.infoBox}>
            <KoriaLogo size="sm" variant="light" containerStyle={styles.logo} />
            <View>
              <Text style={styles.infoLabel}>Montant requis</Text>
              <Text style={styles.infoValue}>10.000F Celtis</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={styles.confirmBtn}
            onPress={() => router.push('/(agent)/waiting-deposit')}
          >
            <Ionicons name="checkmark-circle" size={24} color="#ffffff" style={{marginRight: 8}} />
            <Text style={styles.confirmBtnText}>Oui, je confirme</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.cancelLink}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelLinkText}>Annuler la mission</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  modalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 32,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 20, elevation: 15,
  },
  iconWrapper: {
    width: 96,
    height: 96,
    backgroundColor: '#FEF3C7',
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  boldTeal: { fontWeight: 'bold', color: '#0F766E' },
  bold: { fontWeight: 'bold', color: '#111827' },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#CCFBF1',
    borderRadius: 20,
    padding: 16,
    width: '100%',
    marginBottom: 24,
  },
  logo: { marginRight: 16 },
  infoLabel: { fontSize: 12, color: '#6B7280' },
  infoValue: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  confirmBtn: {
    width: '100%',
    height: 64,
    backgroundColor: '#22C55E',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  cancelLink: { marginTop: 16, padding: 8 },
  cancelLinkText: { color: '#6B7280', fontSize: 14, textDecorationLine: 'underline' },
});
