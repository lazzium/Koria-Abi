import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const notifications = [
  {
    icon: "checkmark-circle",
    iconBg: "#CCFBF1",
    iconColor: "#14B8A6",
    title: "Mission terminée",
    message: "Votre transfert de 10 000 F a été effectué avec succès",
    time: "Il y a 5 min",
    unread: true
  },
  {
    icon: "notifications",
    iconBg: "#DBEAFE",
    iconColor: "#3B82F6",
    title: "Mission acceptée",
    message: "L'agent Mathieu a accepté votre demande",
    time: "Il y a 15 min",
    unread: true
  },
  {
    icon: "gift",
    iconBg: "#F3E8FF",
    iconColor: "#A855F7",
    title: "Parrainage",
    message: "Invitez un ami et gagnez 500 F de réduction",
    time: "Il y a 2h",
    unread: true
  },
  {
    icon: "alert-circle",
    iconBg: "#FEF3C7",
    iconColor: "#F59E0B",
    title: "Rappel",
    message: "Complétez votre profil pour une meilleure expérience",
    time: "Hier",
    unread: false
  },
  {
    icon: "notifications",
    iconBg: "#F3F4F6",
    iconColor: "#6B7280",
    title: "Bienvenue sur Koria",
    message: "Bienvenue ! Effectuez votre premier transfert",
    time: "3 mars",
    unread: false
  },
];

export default function NotificationsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="chevron-back" size={24} color="#374151" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Notifications</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.headerActionText}>Tout marquer lu</Text>
          </TouchableOpacity>
        </View>
        
        {/* List */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {notifications.map((notif, index) => (
            <TouchableOpacity 
              key={index}
              style={[
                styles.notifItem,
                notif.unread ? styles.notifItemUnread : styles.notifItemRead
              ]}
            >
              <View style={[styles.iconContainer, { backgroundColor: notif.iconBg }]}>
                {/* Fixed explicitly typing icons mapping */}
                <Ionicons name={notif.icon as any} size={20} color={notif.iconColor} />
              </View>
              
              <View style={styles.textContainer}>
                <View style={styles.titleRow}>
                  <Text style={styles.notifTitle}>{notif.title}</Text>
                  {notif.unread && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.notifMessage} numberOfLines={2}>
                  {notif.message}
                </Text>
                <View style={styles.timeRow}>
                  <Ionicons name="time-outline" size={12} color="#9CA3AF" />
                  <Text style={styles.timeText}>{notif.time}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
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
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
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
  headerActionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#14B8A6',
  },
  content: {
    flex: 1,
  },
  notifItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  notifItemUnread: {
    backgroundColor: 'rgba(20, 184, 166, 0.05)',
  },
  notifItemRead: {
    backgroundColor: '#ffffff',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginRight: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    backgroundColor: '#14B8A6',
    borderRadius: 4,
  },
  notifMessage: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 6,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 4,
  },
});
