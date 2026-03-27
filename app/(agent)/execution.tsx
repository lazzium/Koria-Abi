import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ExecutionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Success header */}
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View style={styles.headerIconWrapper}>
              <Ionicons name="checkmark-circle" size={32} color="#22C55E" />
            </View>
            <View>
              <Text style={styles.headerTitle}>Paiement reçu !</Text>
              <Text style={styles.headerSub}>10.200F vérifié avec succès</Text>
            </View>
          </View>
        </View>
        
        {/* Content */}
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.instructionCard}>
            <Text style={styles.cardLabel}>Consigne</Text>
            <Text style={styles.cardInfo}>
              Veuillez envoyer <Text style={styles.boldTeal}>10.000F Celtis</Text> au numéro du bénéficiaire
            </Text>
          </View>
          
          <View style={styles.numberCard}>
            <Text style={styles.cardLabel}>Numéro du bénéficiaire</Text>
            <View style={styles.numberRow}>
              <Text style={styles.numberText}>01 XX XX XX</Text>
              <TouchableOpacity style={styles.copyBtn}>
                <Ionicons name="copy" size={20} color="#0D9488" />
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.detailsList}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Montant à envoyer</Text>
              <Text style={styles.detailValue}>10.000F</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Réseau</Text>
              <Text style={styles.detailValue}>Celtis</Text>
            </View>
            <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.detailLabel}>Votre commission</Text>
              <Text style={styles.commissionValue}>+200F</Text>
            </View>
          </View>
        </ScrollView>
        
        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.doneBtn}
            onPress={() => router.push('/(agent)/mission-success')}
          >
            <Ionicons name="checkmark-circle" size={24} color="#ffffff" style={{marginRight: 8}} />
            <Text style={styles.doneBtnText}>MISSION TERMINEE</Text>
          </TouchableOpacity>
          <Text style={styles.footerNote}>Cliquez uniquement après avoir envoyé les fonds</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#22C55E' },
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    backgroundColor: '#22C55E',
    padding: 24,
    paddingTop: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerIconWrapper: {
    width: 64,
    height: 64,
    backgroundColor: '#ffffff',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' },
  headerSub: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  content: { flex: 1 },
  contentContainer: { paddingHorizontal: 24, paddingTop: 24 },
  instructionCard: {
    backgroundColor: '#F0FDFA',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  cardLabel: { fontSize: 14, color: '#6B7280', marginBottom: 8 },
  cardInfo: { fontSize: 18, color: '#111827', lineHeight: 26 },
  boldTeal: { color: '#0F766E', fontWeight: 'bold' },
  numberCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 20,
    marginTop: 8,
  },
  numberText: { fontSize: 24, fontWeight: 'bold', color: '#111827', letterSpacing: 2 },
  copyBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#CCFBF1',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailsList: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  detailLabel: { fontSize: 14, color: '#6B7280' },
  detailValue: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  commissionValue: { fontSize: 16, fontWeight: 'bold', color: '#22C55E' },
  footer: { padding: 24, paddingBottom: 40 },
  doneBtn: {
    width: '100%',
    height: 64,
    backgroundColor: '#22C55E',
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#22C55E', shadowOpacity: 0.3, shadowRadius: 10, elevation: 8,
  },
  doneBtnText: { color: '#ffffff', fontSize: 18, fontWeight: 'bold' },
  footerNote: { textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginTop: 12 },
});
