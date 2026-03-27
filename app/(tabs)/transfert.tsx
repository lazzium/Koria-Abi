import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const transactions = [
  { type: "Transfert", from: "MTN", to: "Celtis", amount: "10 000", fee: "200", date: "Aujourd'hui, 14:35", status: "done", agent: "Agent Mathieu" },
  { type: "Transfert", from: "Moov", to: "MTN", amount: "25 000", fee: "400", date: "Hier, 10:22", status: "done", agent: "Agent Carine" },
  { type: "Dépôt", from: "Espèces", to: "MTN", amount: "50 000", fee: "0", date: "5 mars, 16:45", status: "done", agent: "Agent Kofi" },
  { type: "Transfert", from: "MTN", to: "Celtis", amount: "15 000", fee: "250", date: "3 mars, 09:15", status: "cancelled", agent: "Agent Paul" },
];

export default function TransfertScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Historique</Text>
      </View>
      
      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#111827' }]}>12</Text>
          <Text style={styles.statLabel}>Missions</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#14b8a6' }]}>11</Text>
          <Text style={styles.statLabel}>Terminées</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: '#ef4444' }]}>1</Text>
          <Text style={styles.statLabel}>Annulées</Text>
        </View>
      </View>

      {/* List */}
      <ScrollView style={styles.list} contentContainerStyle={{ padding: 16 }}>
        {transactions.map((tx, index) => (
          <View key={index} style={styles.txCard}>
            <View style={[styles.iconWrapper, tx.status === 'done' ? styles.bgTeal : styles.bgRed]}>
              <Ionicons name="swap-horizontal" size={20} color={tx.status === 'done' ? '#14b8a6' : '#ef4444'} />
            </View>
            <View style={styles.txDetails}>
              <View style={styles.txRow}>
                <Text style={styles.txType}>{tx.type}</Text>
                <Text style={[styles.txAmount, tx.status === 'done' ? { color: '#111827' } : { color: '#ef4444' }]}>
                  {tx.amount} F
                </Text>
              </View>
              <Text style={styles.txRoute}>{tx.from} vers {tx.to}</Text>
              <View style={[styles.txRow, { marginTop: 8 }]}>
                <Text style={styles.txDate}>{tx.date}</Text>
                <View style={styles.statusWrapper}>
                  <Ionicons name={tx.status === 'done' ? 'checkmark-circle' : 'close-circle'} size={14} color={tx.status === 'done' ? '#14b8a6' : '#ef4444'} />
                  <Text style={[styles.statusText, tx.status === 'done' ? { color: '#14b8a6' } : { color: '#ef4444' }]}>
                    {tx.status === 'done' ? 'Terminée' : 'Annulée'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: {
    backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', 
    padding: 16, paddingTop: 60, borderBottomWidth: 1, borderBottomColor: '#f3f4f6'
  },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', marginLeft: 16 },
  statsContainer: {
    backgroundColor: '#fff', flexDirection: 'row', paddingHorizontal: 24, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#f3f4f6', justifyContent: 'space-between'
  },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: 'bold' },
  statLabel: { fontSize: 12, color: '#6b7280', marginTop: 4 },
  list: { flex: 1 },
  txCard: {
    backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 12,
    flexDirection: 'row', alignItems: 'flex-start',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2
  },
  iconWrapper: {
    width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 12
  },
  bgTeal: { backgroundColor: '#ccfbf1' },
  bgRed: { backgroundColor: '#fee2e2' },
  txDetails: { flex: 1 },
  txRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  txType: { fontSize: 16, fontWeight: '500', color: '#111827' },
  txAmount: { fontSize: 14, fontWeight: 'bold' },
  txRoute: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  txDate: { fontSize: 12, color: '#9ca3af' },
  statusWrapper: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statusText: { fontSize: 12, marginLeft: 4 }
});
