import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../../components/KoriaLogo';

export default function AgentWalletScreen() {
  const router = useRouter();

  const transactions = [
    { type: "Commission", amount: "+200F", time: "Il y a 5 min", success: true },
    { type: "Retrait", amount: "-10.000F", time: "Hier, 18:30", success: false },
    { type: "Commission", amount: "+350F", time: "Hier, 14:20", success: true },
    { type: "Commission", amount: "+150F", time: "Hier, 11:45", success: true },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header Content */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={20} color="#ffffff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Mon Portefeuille</Text>
          </View>
        </View>

        {/* Floating Balance Card */}
        <View style={styles.balanceCardWrapper}>
          <View style={styles.balanceCard}>
            <View style={styles.balanceRow}>
              <KoriaLogo size="md" variant="white" containerStyle={{marginRight: 16}} />
              <View>
                <Text style={styles.balanceLabel}>Solde disponible</Text>
                <Text style={styles.balanceValue}>15.500F</Text>
              </View>
            </View>

            <View style={styles.actionButtonsRow}>
              <TouchableOpacity style={styles.withdrawBtn}>
                <Ionicons name="arrow-up" size={20} color="#0D9488" style={{marginRight: 8}} />
                <Text style={styles.withdrawBtnText}>Retirer</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.subBtn}>
                <Ionicons name="card" size={20} color="#ffffff" style={{marginRight: 8}} />
                <Text style={styles.subBtnText}>Abonnement</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          {/* Stats grid */}
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <View style={styles.statLabelRow}>
                <Ionicons name="trending-up" size={16} color="#22C55E" />
                <Text style={styles.statLabel}>Cette semaine</Text>
              </View>
              <Text style={styles.statAmount}>24.500F</Text>
            </View>

            <View style={styles.statBox}>
              <View style={styles.statLabelRow}>
                <Ionicons name="trending-up" size={16} color="#0D9488" />
                <Text style={styles.statLabel}>Ce mois</Text>
              </View>
              <Text style={styles.statAmount}>98.000F</Text>
            </View>
          </View>

          {/* Transactions list */}
          <Text style={styles.txTitle}>Transactions récentes</Text>
          <View style={styles.txList}>
            {transactions.map((tx, index) => (
              <View key={index} style={styles.txItem}>
                <View style={[styles.txIconBox, tx.success ? styles.txIconSuccess : styles.txIconError]}>
                  {tx.success ? (
                    <Ionicons name="trending-up" size={20} color="#22C55E" />
                  ) : (
                    <Ionicons name="arrow-up" size={20} color="#9CA3AF" />
                  )}
                </View>
                <View style={styles.txInfo}>
                  <Text style={styles.txType}>{tx.type}</Text>
                  <Text style={styles.txTime}>{tx.time}</Text>
                </View>
                <Text style={[styles.txAmount, tx.success ? styles.txAmountSuccess : styles.txAmountError]}>
                  {tx.amount}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#111827' },
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    backgroundColor: '#111827',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 80, // space for floating card
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  balanceCardWrapper: {
    paddingHorizontal: 24,
    marginTop: -64,
    zIndex: 10,
  },
  balanceCard: {
    backgroundColor: '#14B8A6',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    marginBottom: 4,
  },
  balanceValue: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  withdrawBtn: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  withdrawBtnText: {
    color: '#0F766E',
    fontSize: 14,
    fontWeight: 'bold',
  },
  subBtn: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  subBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 8,
  },
  statAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  txTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  txList: {
    gap: 12,
  },
  txItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  txIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  txIconSuccess: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
  },
  txIconError: {
    backgroundColor: '#F3F4F6',
  },
  txInfo: {
    flex: 1,
  },
  txType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  txTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  txAmount: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  txAmountSuccess: {
    color: '#22C55E',
  },
  txAmountError: {
    color: '#111827',
  },
});
