import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../components/KoriaLogo';

const menuItems = [
  { icon: "home", label: "Accueil", active: true, route: "/(tabs)" },
  { icon: "time", label: "Historique", active: false, route: "/(tabs)/transfert" },
  { icon: "person", label: "Profil", active: false, route: "/(tabs)/autre" },
  { icon: "notifications", label: "Notifications", badge: 3, active: false, route: "/notifications" },
  { icon: "gift", label: "Parrainage", active: false, route: "/referral" },
  { icon: "settings", label: "Paramètres", active: false, route: "/(tabs)/autre" },
];

export default function SidebarScreen() {
  const router = useRouter();
  const screenWidth = Dimensions.get('window').width;

  const navigateTo = (route) => {
    router.replace(route);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Sidebar proper */}
        <View style={[styles.sidebar, { width: screenWidth * 0.75 }]}>
          {/* Profile */}
          <View style={styles.profileSection}>
            <View style={styles.profileRow}>
              <KoriaLogo size="md" variant="light" containerStyle={styles.profileLogo} />
              <View style={styles.profileTextGroup}>
                <Text style={styles.profileName}>Amina Koffi</Text>
                <Text style={styles.profilePhone}>+229 97 45 67 89</Text>
              </View>
            </View>
          </View>
          
          {/* Menu */}
          <View style={styles.menuContainer}>
            {menuItems.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={[
                  styles.menuItem,
                  item.active && styles.menuItemActive
                ]}
                onPress={() => item.route && navigateTo(item.route)}
              >
                <Ionicons 
                  name={item.icon as any} 
                  size={20} 
                  color={item.active ? "#2DD4BF" : "#D1D5DB"} 
                  style={styles.menuIcon} 
                />
                <Text style={[
                  styles.menuLabel,
                  item.active ? styles.menuLabelActive : styles.menuLabelInactive
                ]}>
                  {item.label}
                </Text>
                
                {!!item.badge && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                )}
                
                <Ionicons name="chevron-forward" size={16} color="#4B5563" />
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.logoutButton} onPress={() => router.replace('/welcome')}>
              <Ionicons name="log-out-outline" size={20} color="#F87171" style={styles.logoutIcon} />
              <Text style={styles.logoutText}>Se déconnecter</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Overlay transparent to close */}
        <TouchableOpacity 
          style={styles.overlay} 
          activeOpacity={1} 
          onPress={() => router.back()}
        >
          <View style={styles.closeButton}>
            <Ionicons name="close" size={20} color="#374151" />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#111827', // Gray-900 background for top statusbar
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // simulate overlay if used as modal
  },
  sidebar: {
    height: '100%',
    backgroundColor: '#111827',
    flexDirection: 'col',
  },
  profileSection: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileLogo: {
    marginRight: 16,
  },
  profileTextGroup: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  profilePhone: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 2,
  },
  menuContainer: {
    flex: 1,
    paddingVertical: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  menuItemActive: {
    backgroundColor: 'rgba(20, 184, 166, 0.2)',
    borderRightWidth: 4,
    borderRightColor: '#2DD4BF',
  },
  menuIcon: {
    marginRight: 16,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
  },
  menuLabelActive: {
    color: '#2DD4BF',
  },
  menuLabelInactive: {
    color: '#D1D5DB',
  },
  badge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
    marginRight: 12,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutIcon: {
    marginRight: 12,
  },
  logoutText: {
    fontSize: 14,
    color: '#F87171',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
  },
});
