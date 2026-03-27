import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const favoriteNetworks = [
  { name: "MTN", number: "+229 97 45 67 89", color: "#facc15" },
  { name: "Moov", number: "+229 66 12 34 56", color: "#3b82f6" },
];

import { useRouter } from 'expo-router';

// ... (favoriteNetworks constant)

export default function ProfilScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
      </View>
      
      {/* Profile photo */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatarPlaceholder}>
             <Text style={styles.avatarText}>A</Text>
          </View>
          <TouchableOpacity style={styles.cameraBtn}>
            <Ionicons name="camera" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.profileName}>Amina Koffi</Text>
        <Text style={styles.profileDate}>Membre depuis Mars 2024</Text>
      </View>
      
      <ScrollView style={styles.content}>
        {/* Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>INFORMATIONS</Text>
          
          <TouchableOpacity style={styles.infoRow}>
            <Ionicons name="person" size={20} color="#9ca3af" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Nom complet</Text>
              <Text style={styles.infoValue}>Amina Koffi</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Ionicons name="call" size={20} color="#9ca3af" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Téléphone</Text>
              <Text style={styles.infoValue}>+229 97 45 67 89</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
          </TouchableOpacity>
        </View>
        
        {/* Menu Additionnel (Parrainage & Paramètres) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>OPTIONS</Text>
          
          <TouchableOpacity style={styles.infoRow} onPress={() => router.push('/referral')}>
            <Ionicons name="gift" size={20} color="#14b8a6" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoValue}>Parrainage</Text>
              <Text style={styles.infoLabel}>Gagnez des récompenses</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Ionicons name="settings" size={20} color="#6b7280" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoValue}>Paramètres</Text>
              <Text style={styles.infoLabel}>Sécurité et préférences</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
          </TouchableOpacity>
        </View>

        {/* Favorite networks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>RÉSEAUX FAVORIS</Text>
            <TouchableOpacity>
              <Text style={styles.addText}>Ajouter</Text>
            </TouchableOpacity>
          </View>
          
          {favoriteNetworks.map((network, index) => (
            <View key={index} style={[styles.networkRow, index === favoriteNetworks.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={[styles.networkIcon, { backgroundColor: network.color }]}>
                <Ionicons name="phone-portrait" size={20} color="#fff" />
              </View>
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoValue}>{network.name}</Text>
                <Text style={styles.infoLabel}>{network.number}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
            </View>
          ))}
        </View>
      </ScrollView>
      
      {/* Save button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>Enregistrer</Text>
        </TouchableOpacity>
      </View>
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
  profileHeader: {
    backgroundColor: '#fff', alignItems: 'center', paddingVertical: 32, borderBottomWidth: 1, borderBottomColor: '#f3f4f6'
  },
  avatarContainer: { position: 'relative', marginBottom: 16 },
  avatarPlaceholder: {
    width: 96, height: 96, backgroundColor: '#e5e7eb', borderRadius: 48,
    alignItems: 'center', justifyContent: 'center'
  },
  avatarText: { fontSize: 36, fontWeight: 'bold', color: '#111827' },
  cameraBtn: {
    position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, backgroundColor: '#111827',
    borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff'
  },
  profileName: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
  profileDate: { fontSize: 14, color: '#6b7280' },
  content: { flex: 1 },
  section: { backgroundColor: '#fff', marginTop: 12, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#f3f4f6' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 24 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: '#6b7280', paddingHorizontal: 24, paddingVertical: 12, letterSpacing: 0.5 },
  addText: { fontSize: 12, fontWeight: '600', color: '#14b8a6' },
  infoRow: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#f3f4f6'
  },
  infoTextContainer: { flex: 1, marginLeft: 16 },
  infoLabel: { fontSize: 12, color: '#6b7280', marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: '500', color: '#111827' },
  networkRow: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#f3f4f6'
  },
  networkIcon: { width: 40, height: 40, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  footer: { backgroundColor: '#fff', padding: 24, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  saveBtn: {
    height: 48, backgroundColor: '#14b8a6', borderRadius: 12, alignItems: 'center', justifyContent: 'center'
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});
