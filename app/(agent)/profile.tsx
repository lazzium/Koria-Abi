import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const sections = [
    {
      title: "Compte",
      items: [
        { icon: "person", label: "Mon Profil" },
        { icon: "call", label: "Mes numéros d'opération" },
        { icon: "lock-closed", label: "Sécurité" },
      ]
    },
    {
      title: "Préférences",
      items: [
        { icon: "notifications", label: "Notifications", toggle: true },
        { icon: "shield-checkmark", label: "Confidentialité" },
      ]
    },
    {
      title: "Support",
      items: [
        { icon: "chatbubble-ellipses", label: "Avis des clients", rating: "4.8" },
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Paramètres</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          {/* Profile Card */}
          <TouchableOpacity style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>BK</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Bakary Koné</Text>
              <Text style={styles.profilePhone}>+225 07 XX XX XX</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          {/* Settings Sections */}
          {sections.map((section, idx) => (
            <View key={idx} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title.toUpperCase()}</Text>
              <View style={styles.sectionCard}>
                {section.items.map((item, index) => (
                  <TouchableOpacity 
                    key={index} 
                    style={[styles.itemRow, index === section.items.length - 1 && { borderBottomWidth: 0 }]}
                    onPress={() => item.toggle && setNotificationsEnabled(!notificationsEnabled)}
                  >
                    <View style={styles.itemIconWrapper}>
                      <Ionicons name={item.icon as any} size={20} color="#0D9488" />
                    </View>
                    <Text style={styles.itemLabel}>{item.label}</Text>
                    
                    {item.toggle ? (
                      <Switch 
                        value={notificationsEnabled} 
                        onValueChange={setNotificationsEnabled}
                        trackColor={{ false: "#D1D5DB", true: "#14B8A6" }}
                        thumbColor="#ffffff"
                      />
                    ) : item.rating ? (
                      <View style={styles.ratingBadge}>
                        <Text style={styles.ratingText}>{item.rating}</Text>
                        <Ionicons name="star" size={12} color="#F59E0B" />
                      </View>
                    ) : (
                      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          {/* Logout Button */}
          <TouchableOpacity 
            style={styles.logoutBtn}
            onPress={() => router.replace('/welcome')}
          >
            <Ionicons name="log-out" size={20} color="#EF4444" style={{marginRight: 8}} />
            <Text style={styles.logoutText}>Se déconnecter</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  content: { flex: 1 },
  contentContainer: { paddingHorizontal: 24, paddingTop: 24, paddingBottom: 40 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 32,
  },
  avatar: {
    width: 60,
    height: 60,
    backgroundColor: '#14B8A6',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#ffffff', fontSize: 20, fontWeight: 'bold' },
  profileInfo: { flex: 1, marginLeft: 16 },
  profileName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  profilePhone: { fontSize: 14, color: '#6B7280', marginTop: 2 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#9CA3AF', marginBottom: 12, letterSpacing: 1 },
  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  itemIconWrapper: {
    width: 40,
    height: 40,
    backgroundColor: '#F0FDFA',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  itemLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: '#111827' },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  ratingText: { fontSize: 13, fontWeight: 'bold', color: '#F59E0B' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  logoutText: { fontSize: 16, color: '#EF4444', fontWeight: 'bold' },
});
