import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../components/KoriaLogo';

export default function RoleSelectionScreen() {
  const router = useRouter();
  
  const roles = [
    {
      id: "client",
      title: "Client",
      description: "Envoyez de l'argent facilement via nos agents de proximité",
      icon: "person",
      color: "#14B8A6", // teal-500
      available: true,
      route: "/phone-input"
    },
    {
      id: "agent",
      title: "Agent",
      description: "Devenez agent Koria et gagnez des commissions sur chaque transfert",
      icon: "briefcase",
      color: "#0D9488", // teal-600
      available: true,
      route: "/phone-input" // could pass a param ?type=agent
    },
    {
      id: "admin",
      title: "Administrateur",
      description: "Gérez et supervisez les opérations de la plateforme",
      icon: "shield-checkmark",
      color: "#9CA3AF", // gray-400
      available: false,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <KoriaLogo size="lg" variant="light" containerStyle={styles.logo} />
          <Text style={styles.title}>Bienvenue sur Koria</Text>
          <Text style={styles.subtitle}>Choisissez votre type de compte pour commencer</Text>
        </View>

        {/* Roles List */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {roles.map((role) => (
            <TouchableOpacity
              key={role.id}
              disabled={!role.available}
              style={[
                styles.roleCard,
                !role.available && styles.roleCardDisabled
              ]}
              onPress={() => {
                if(role.route) {
                  router.push({ pathname: role.route, params: { role: role.id } });
                }
              }}
            >
              <View style={[styles.iconContainer, { backgroundColor: role.color }]}>
                <Ionicons name={role.icon as any} size={24} color="#ffffff" />
              </View>
              
              <View style={styles.roleInfo}>
                <View style={styles.roleTitleRow}>
                  <Text style={styles.roleTitle}>{role.title}</Text>
                  {!role.available && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>Bientôt</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.roleDesc}>{role.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            En continuant, vous acceptez nos{" "}
            <Text style={styles.linkText}>Conditions d'utilisation</Text>
            {" "}et notre{" "}
            <Text style={styles.linkText}>Politique de confidentialité</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1, backgroundColor: '#F0FDFA' }, // light teal bg
  header: {
    alignItems: 'center',
    paddingTop: 64,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  logo: { marginBottom: 24 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  roleCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  roleCardDisabled: {
    backgroundColor: '#F9FAFB',
    borderColor: '#F3F4F6',
    opacity: 0.6,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  roleInfo: {
    flex: 1,
  },
  roleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  roleDesc: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  badge: {
    backgroundColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: 'bold',
  },
  footer: {
    padding: 24,
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    color: '#14B8A6',
    textDecorationLine: 'underline',
  },
});
