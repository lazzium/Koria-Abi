import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AgentMissionsScreen() {
  const missions = [
    { title: "Transfert 10.000F", sub: "MTN → Celtis", status: "Terminé", date: "Aujourd'hui, 14:30", commission: "+200F" },
    { title: "Transfert 5.000F", sub: "Moov → MTN", status: "Terminé", date: "Hier, 18:20", commission: "+150F" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mes Missions</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <View style={styles.tabsContainer}>
            <TouchableOpacity style={[styles.tab, styles.tabActive]}>
              <Text style={styles.tabTextActive}>Terminées</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>En cours</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.list}>
            {missions.map((mission, index) => (
              <View key={index} style={styles.missionCard}>
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.cardTitle}>{mission.title}</Text>
                    <Text style={styles.cardSub}>{mission.sub}</Text>
                  </View>
                  <Text style={styles.cardCommission}>{mission.commission}</Text>
                </View>
                <View style={styles.cardFooter}>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{mission.status}</Text>
                  </View>
                  <Text style={styles.dateText}>{mission.date}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { padding: 24, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  content: { flex: 1 },
  contentContainer: { padding: 24 },
  tabsContainer: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  tab: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#E5E7EB' },
  tabActive: { backgroundColor: '#14B8A6', borderColor: '#14B8A6' },
  tabTextActive: { color: '#ffffff', fontWeight: 'bold' },
  tabText: { color: '#6B7280' },
  list: { gap: 16 },
  missionCard: { backgroundColor: '#ffffff', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#E5E7EB' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  cardSub: { fontSize: 14, color: '#6B7280' },
  cardCommission: { fontSize: 16, fontWeight: 'bold', color: '#22C55E' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  statusBadge: { backgroundColor: '#F0FDF4', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8 },
  statusText: { fontSize: 12, color: '#22C55E', fontWeight: 'bold' },
  dateText: { fontSize: 12, color: '#9CA3AF' },
});
