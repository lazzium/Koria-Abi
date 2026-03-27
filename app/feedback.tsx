import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function FeedbackScreen() {
  const router = useRouter();
  const [rating, setRating] = useState(4);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          {/* Success header */}
          <View style={styles.headerArea}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={40} color="#14B8A6" />
            </View>
            <Text style={styles.headerTitle}>Mission accomplie !</Text>
            <Text style={styles.headerSub}>Votre transfert a été effectué avec succès</Text>
          </View>
          
          {/* Content */}
          <View style={styles.content}>
            {/* Summary card */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Montant transféré</Text>
                <Text style={styles.summaryValue}>10 000 FCFA</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Frais</Text>
                <Text style={styles.summaryValueLight}>200 FCFA</Text>
              </View>
              <View style={styles.summaryRowLast}>
                <Text style={styles.summaryLabel}>Bénéficiaire</Text>
                <Text style={styles.summaryValueLight}>+229 66 78 90 12</Text>
              </View>
            </View>
            
            {/* Rating */}
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingTitle}>Comment était l'agent Mathieu ?</Text>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <TouchableOpacity key={star} onPress={() => setRating(star)} style={styles.starBtn}>
                    <Ionicons 
                      name="star" 
                      size={40} 
                      color={star <= rating ? "#FACC15" : "#D1D5DB"} 
                    />
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.ratingSub}>
                {rating}/5 - {rating >= 4 ? "Très bien" : rating >= 3 ? "Bien" : "Moyen"}
              </Text>
            </View>
            
            {/* Comment */}
            <View style={styles.commentContainer}>
              <TextInput 
                style={styles.textArea}
                multiline
                textAlignVertical="top"
                placeholder="Laissez un commentaire (optionnel)..."
                placeholderTextColor="#9CA3AF"
                defaultValue="Rapide et efficace !"
              />
            </View>
            
            {/* Report */}
            <TouchableOpacity style={styles.reportRow}>
              <Ionicons name="warning-outline" size={16} color="#EF4444" style={styles.reportIcon} />
              <Text style={styles.reportText}>Signaler un problème</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        
        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.doneButton}
            onPress={() => router.replace('/(tabs)')}
          >
            <Text style={styles.doneButtonText}>Terminer</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 64,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  successIcon: {
    width: 80,
    height: 80,
    backgroundColor: '#ffffff',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  headerSub: {
    fontSize: 14,
    color: '#CCFBF1',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -32,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryRowLast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  summaryValueLight: {
    fontSize: 14,
    color: '#374151',
  },
  ratingContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  ratingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 16,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 8,
  },
  starBtn: {
    padding: 4,
  },
  ratingSub: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
  commentContainer: {
    marginBottom: 24,
  },
  textArea: {
    width: '100%',
    height: 96,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    fontSize: 14,
    color: '#374151',
  },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  reportIcon: {
    marginRight: 8,
  },
  reportText: {
    fontSize: 14,
    color: '#EF4444',
  },
  footer: {
    padding: 24,
  },
  doneButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#14B8A6',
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
