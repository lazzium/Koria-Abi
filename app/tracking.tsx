import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../components/KoriaLogo';

const steps = [
  { label: "Paiement envoyé", status: "done", time: "14:32" },
  { label: "Paiement reçu par l'agent", status: "done", time: "14:33" },
  { label: "Dépôt Celtis en cours", status: "current", time: "" },
  { label: "Transaction terminée", status: "pending", time: "" },
];

export default function TrackingScreen() {
  const router = useRouter();

  useEffect(() => {
    // Automatically navigate to feedback screen after 3 seconds for demonstration
    const timer = setTimeout(() => {
      router.push('/feedback');
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header with agent */}
        <View style={styles.headerArea}>
          <Text style={styles.headerTitle}>Suivi de l'opération</Text>
          
          <View style={styles.agentInfoContainer}>
            <KoriaLogo size="md" variant="white" containerStyle={styles.agentAvatar} />
            <View style={styles.agentTextContainer}>
              <Text style={styles.agentName}>Agent Mathieu</Text>
              <Text style={styles.agentSubtitle}>Effectue votre transfert...</Text>
            </View>
            <View style={styles.agentActions}>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="call" size={20} color="#ffffff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtn}>
                <Ionicons name="chatbubble-ellipses" size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        
        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Summary */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>MTN vers Celtis</Text>
              <Text style={styles.summaryValue}>10 000 FCFA</Text>
            </View>
            <Text style={styles.summarySub}>Vers +229 66 78 90 12</Text>
          </View>
          
          {/* Progress steps */}
          <View style={styles.stepsContainer}>
            {steps.map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepIndicatorCol}>
                  {step.status === "done" ? (
                    <View style={[styles.stepDot, styles.stepDotDone]}>
                      <Ionicons name="checkmark-circle" size={20} color="#ffffff" />
                    </View>
                  ) : step.status === "current" ? (
                    <View style={[styles.stepDot, styles.stepDotCurrent]}>
                      <ActivityIndicator size="small" color="#14B8A6" />
                    </View>
                  ) : (
                    <View style={[styles.stepDot, styles.stepDotPending]}>
                      <View style={styles.stepDotInnerPending} />
                    </View>
                  )}
                  {index < steps.length - 1 && (
                    <View style={[
                      styles.stepLine,
                      step.status === "done" ? styles.stepLineDone : styles.stepLinePending
                    ]} />
                  )}
                </View>
                <View style={styles.stepTextCol}>
                  <Text style={[
                    styles.stepLabel,
                    step.status === "pending" ? styles.stepLabelPending : styles.stepLabelActive
                  ]}>
                    {step.label}
                  </Text>
                  {!!step.time && <Text style={styles.stepTime}>{step.time}</Text>}
                  {step.status === "current" && <Text style={styles.stepCurrentText}>En cours...</Text>}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
        
        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.reportButton}>
            <Text style={styles.reportButtonText}>Signaler un problème</Text>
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
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  agentInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  agentAvatar: {
    marginRight: 16,
  },
  agentTextContainer: {
    flex: 1,
  },
  agentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  agentSubtitle: {
    fontSize: 14,
    color: '#CCFBF1',
  },
  agentActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  summaryCard: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#111827',
  },
  summarySub: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  stepsContainer: {
    marginLeft: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepIndicatorCol: {
    alignItems: 'center',
  },
  stepDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotDone: {
    backgroundColor: '#14B8A6',
  },
  stepDotCurrent: {
    backgroundColor: '#CCFBF1',
  },
  stepDotPending: {
    backgroundColor: '#F3F4F6',
  },
  stepDotInnerPending: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
  },
  stepLine: {
    width: 2,
    height: 48,
  },
  stepLineDone: {
    backgroundColor: '#14B8A6',
  },
  stepLinePending: {
    backgroundColor: '#E5E7EB',
  },
  stepTextCol: {
    paddingLeft: 16,
    paddingTop: 4,
    paddingBottom: 32,
    flex: 1,
  },
  stepLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  stepLabelActive: {
    color: '#111827',
  },
  stepLabelPending: {
    color: '#9CA3AF',
  },
  stepTime: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
  stepCurrentText: {
    fontSize: 12,
    color: '#14B8A6',
    marginTop: 4,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  reportButton: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  reportButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '500',
  },
});
