import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../../components/KoriaLogo';

export default function AgentSidebarScreen() {
  const router = useRouter();
  const screenWidth = Dimensions.get('window').width;

  const menuItems = [
    { icon: "home", label: "Accueil", active: true, route: "/(agent)" },
    { icon: "wallet", label: "Portefeuille", route: "/(agent)/wallet" },
    { icon: "time", label: "Historique" },
    { icon: "settings", label: "Paramètres", route: "/(agent)/profile" },
    { icon: "help-circle", label: "Support Litige" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Sidebar content */}
        <View style={[styles.sidebar, { width: screenWidth * 0.8 }]}>
          {/* Close button */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
              <Ionicons name="close" size={24} color="#ffffff" />
            </TouchableOpacity>
          </View>
          
          {/* Profile section */}
          <View style={styles.profileSection}>
            <KoriaLogo size="lg" variant="white" containerStyle={styles.profileLogo} />
            <Text style={styles.profileName}>Bakary Koné</Text>
            <Text style={styles.profileKiosk}>Kiosque Central</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={16} color="#F59E0B" />
              <Text style={styles.ratingText}>4.8 · Agent vérifié</Text>
            </View>
          </View>
          
          {/* Menu items */}
          <View style={styles.menuList}>
            {menuItems.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={[styles.menuItem, item.active && styles.menuItemActive]}
                onPress={() => item.route && router.replace(item.route)}
              >
                <Ionicons 
                  name={item.icon as any} 
                  size={20} 
                  color={item.active ? "#ffffff" : "rgba(255,255,255,0.7)"} 
                  style={styles.menuIcon} 
                />
                <Text style={[styles.menuLabel, item.active ? styles.menuLabelActive : styles.menuLabelInactive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Logout */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/welcome')}>
              <Ionicons name="log-out" size={20} color="#EF4444" style={styles.logoutIcon} />
              <Text style={styles.logoutText}>Déconnexion</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Overlay closing area */}
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#111827' },
  container: { flex: 1, flexDirection: 'row' },
  sidebar: {
    height: '100%',
    backgroundColor: '#111827',
  },
  header: { padding: 16, alignItems: 'flex-end' },
  closeButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileSection: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  profileLogo: { marginBottom: 16 },
  profileName: { fontSize: 18, fontWeight: 'bold', color: '#ffffff' },
  profileKiosk: { fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  ratingText: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  menuList: { flex: 1, padding: 16, paddingTop: 24, gap: 8 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  menuItemActive: { backgroundColor: '#14B8A6' },
  menuIcon: { marginRight: 16 },
  menuLabel: { fontSize: 16, fontWeight: '500' },
  menuLabelActive: { color: '#ffffff' },
  menuLabelInactive: { color: 'rgba(255,255,255,0.7)' },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center' },
  logoutIcon: { marginRight: 12 },
  logoutText: { fontSize: 16, color: '#EF4444', fontWeight: 'bold' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
});
