import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { KoriaLogo } from '../components/KoriaLogo';

const invitedFriends = [
  { name: "Koffi Jean", status: "joined", bonus: "500 F" },
  { name: "Marie Ago", status: "pending", bonus: "-" },
];

export default function ReferralScreen() {
  const router = useRouter();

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
          <Text style={styles.headerTitle}>Parrainage</Text>
        </View>
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Hero */}
          <View style={styles.heroCard}>
            <KoriaLogo size="lg" variant="white" containerStyle={styles.heroLogo} />
            <Text style={styles.heroTitle}>Invitez vos amis</Text>
            <Text style={styles.heroSub}>
              Gagnez une mission sans frais pour chaque ami qui rejoint Koria !
            </Text>
            
            {/* Stats */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>2</Text>
                <Text style={styles.statLabel}>Amis invités</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>500 F</Text>
                <Text style={styles.statLabel}>Bonus gagnés</Text>
              </View>
            </View>
          </View>
          
          {/* Referral code */}
          <View style={styles.codeSection}>
            <Text style={styles.codeSectionTitle}>Votre code de parrainage</Text>
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>KORIA-AMI24</Text>
              <TouchableOpacity style={styles.copyButton}>
                <Ionicons name="copy-outline" size={20} color="#0D9488" />
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity style={styles.shareButton}>
              <Ionicons name="share-social" size={20} color="#ffffff" style={styles.shareIcon} />
              <Text style={styles.shareButtonText}>Partager sur WhatsApp</Text>
            </TouchableOpacity>
          </View>
          
          {/* Invited friends */}
          <View style={styles.friendsSection}>
            <View style={styles.friendsHeader}>
              <Ionicons name="people" size={16} color="#374151" style={styles.friendsIcon} />
              <Text style={styles.friendsTitle}>Amis invités</Text>
            </View>
            
            <View style={styles.friendsList}>
              {invitedFriends.map((friend, index) => (
                <View key={index} style={styles.friendItem}>
                  <KoriaLogo size="sm" variant="light" containerStyle={styles.friendLogo} />
                  <View style={styles.friendInfo}>
                    <Text style={styles.friendName}>{friend.name}</Text>
                    <Text style={[
                      styles.friendStatus,
                      friend.status === "joined" ? styles.friendStatusJoined : styles.friendStatusPending
                    ]}>
                      {friend.status === "joined" ? "Inscrit" : "En attente"}
                    </Text>
                  </View>
                  {friend.status === "joined" && (
                    <View style={styles.friendBonusWrap}>
                      <Ionicons name="checkmark-circle" size={16} color="#0D9488" style={{marginRight: 4}} />
                      <Text style={styles.friendBonus}>{friend.bonus}</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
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
  content: {
    flex: 1,
  },
  heroCard: {
    backgroundColor: '#14B8A6',
    margin: 16,
    padding: 24,
    borderRadius: 24,
    alignItems: 'center',
  },
  heroLogo: {
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  heroSub: {
    fontSize: 14,
    color: '#CCFBF1',
    textAlign: 'center',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 12,
    color: '#CCFBF1',
  },
  codeSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  codeSectionTitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 8,
  },
  codeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
  },
  codeText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    letterSpacing: 2,
    marginLeft: 32,
  },
  copyButton: {
    width: 40,
    height: 40,
    backgroundColor: '#CCFBF1',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 52,
    backgroundColor: '#22C55E', // green-500
    borderRadius: 16,
    marginTop: 16,
  },
  shareIcon: {
    marginRight: 8,
  },
  shareButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  friendsSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  friendsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  friendsIcon: {
    marginRight: 8,
  },
  friendsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  friendsList: {
    gap: 8,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 16,
  },
  friendLogo: {
    marginRight: 12,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  friendStatus: {
    fontSize: 12,
    marginTop: 2,
  },
  friendStatusJoined: {
    color: '#14B8A6',
  },
  friendStatusPending: {
    color: '#F59E0B',
  },
  friendBonusWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  friendBonus: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0D9488',
  },
});
