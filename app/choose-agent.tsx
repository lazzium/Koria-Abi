import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// KoriaLogo Component porting
const KoriaLogo = ({ size = 'md', variant = 'light', containerStyle }) => {
  const isLight = variant === 'light'
  
  return (
    <View style={[{
      width: 48,
      height: 48,
      backgroundColor: isLight ? '#134E4A' : '#ffffff',
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center'
    }, containerStyle]}>
      <Text style={{
        fontSize: 16,
        fontWeight: 'bold',
        color: isLight ? '#ffffff' : '#134E4A'
      }}>K</Text>
    </View>
  )
}

const initialAgents = [
  { id: 1, name: "Agent Mathieu", distance: "300m", rating: 4.8, fee: 200, time: "5 min", selected: true },
  { id: 2, name: "Agent Carine", distance: "450m", rating: 4.6, fee: 200, time: "7 min", selected: false },
  { id: 3, name: "Agent Kofi", distance: "800m", rating: 4.9, fee: 150, time: "12 min", selected: false },
];

export default function ChooseAgentScreen() {
  const router = useRouter();
  const [agents, setAgents] = useState(initialAgents);

  const selectAgent = (id) => {
    setAgents(agents.map(agent => ({
      ...agent,
      selected: agent.id === id
    })));
  };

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
          <Text style={styles.headerTitle}>Choisir un agent</Text>
        </View>
        
        {/* Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Transfert</Text>
              <Text style={styles.summaryValue}>10 000 FCFA</Text>
            </View>
            <View style={[styles.summaryRow, { marginTop: 4 }]}>
              <Text style={styles.summaryLabel}>MTN vers Celtis</Text>
              <Text style={styles.summaryDesc}>+229 66 78 90 12</Text>
            </View>
          </View>
        </View>
        
        {/* Agents list */}
        <ScrollView style={styles.agentsContainer} showsVerticalScrollIndicator={false}>
          <Text style={styles.agentsCount}>Agents disponibles ({agents.length})</Text>
          
          {agents.map((agent) => (
            <TouchableOpacity 
              key={agent.id}
              style={[
                styles.agentCard,
                agent.selected ? styles.agentCardActive : styles.agentCardInactive
              ]}
              onPress={() => selectAgent(agent.id)}
            >
              <View style={styles.agentCardContent}>
                <KoriaLogo containerStyle={styles.agentLogo} />
                <View style={styles.agentInfo}>
                  <View style={styles.agentHeader}>
                    <Text style={styles.agentName}>{agent.name}</Text>
                    {agent.selected && (
                      <View style={styles.checkCircle}>
                        <Ionicons name="checkmark" size={16} color="#ffffff" />
                      </View>
                    )}
                  </View>
                  <View style={styles.agentStats}>
                    <View style={styles.statItem}>
                      <Ionicons name="location-outline" size={12} color="#6B7280" />
                      <Text style={styles.statText}>{agent.distance}</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Ionicons name="star" size={12} color="#EAB308" />
                      <Text style={styles.statText}>{agent.rating}</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Ionicons name="time-outline" size={12} color="#6B7280" />
                      <Text style={styles.statText}>{agent.time}</Text>
                    </View>
                  </View>
                  <View style={styles.feeContainer}>
                    <Text style={styles.feeLabel}>Frais: </Text>
                    <Text style={styles.feeValue}>{agent.fee} FCFA</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        {/* Button */}
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total à payer</Text>
            <Text style={styles.totalValue}>10 200 FCFA</Text>
          </View>
          <TouchableOpacity 
            style={styles.validateButton}
            onPress={() => router.push('/waiting-agent')}
          >
            <Text style={styles.validateButtonText}>Valider cet agent</Text>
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
  summaryContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  summaryCard: {
    padding: 16,
    backgroundColor: '#F0FDFA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#99F6E4',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#4B5563',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  summaryDesc: {
    fontSize: 14,
    color: '#6B7280',
  },
  agentsContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  agentsCount: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  agentCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 12,
  },
  agentCardActive: {
    borderColor: '#14B8A6',
    backgroundColor: '#F0FDFA',
  },
  agentCardInactive: {
    borderColor: '#E5E7EB',
    backgroundColor: '#ffffff',
  },
  agentCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  agentLogo: {
    marginRight: 12,
  },
  agentInfo: {
    flex: 1,
  },
  agentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  agentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  checkCircle: {
    width: 24,
    height: 24,
    backgroundColor: '#14B8A6',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  agentStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  statText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  feeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  feeLabel: {
    fontSize: 14,
    color: '#4B5563',
  },
  feeValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0D9488',
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    color: '#4B5563',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  validateButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#14B8A6',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  validateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
