import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Modal, Image, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useAuth } from '../../../context/AuthContext';
import { staffApi } from '../../../services/staffApi';
import { AboutModal } from '../../../components/modals/AboutModal';
import { TermsModal } from '../../../components/modals/TermsModal';

export default function ProfileScreen() {
  const { logout, user } = useAuth();
  const [showEarningsModal, setShowEarningsModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [earningsData, setEarningsData] = useState({ totalEarnings: 0, totalMonths: 0, avgMonthly: 0 });

  const [profileName, setProfileName] = useState(user?.name || 'Staff Member');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'No email provided');
  const [profileAvatar, setProfileAvatar] = useState<string | null>(null);

  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', 'We need access to your photos to change the avatar.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setProfileAvatar(result.assets[0].uri);
    }
  };

  useEffect(() => {
    if (showEarningsModal) {
      fetchPayslips();
    }
  }, [showEarningsModal]);

  const fetchPayslips = async () => {
    try {
      const response = await staffApi.getPayslips();
      if (response && response.totalEarnings !== undefined) {
        setEarningsData(response);
      }
    } catch (error) {
      console.log('Failed to fetch payslips:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        <View style={styles.profileCard}>
          <TouchableOpacity style={styles.avatar} onPress={pickAvatar}>
            {profileAvatar ? (
              <Image source={{ uri: profileAvatar }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarText}>{profileName.charAt(0).toUpperCase()}</Text>
            )}
            <View style={styles.avatarEditBadge}>
              <Icon name="camera-plus" size={12} color="#FFF" />
            </View>
          </TouchableOpacity>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profileName}</Text>
            <Text style={styles.profileRole}>GATE GUARD •</Text>
            <Text style={styles.profileEmail}>{profileEmail}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => {
            setEditName(profileName);
            setEditEmail(profileEmail);
            setShowEditModal(true);
          }}>
            <Icon name="pencil" size={16} color="#FBC02D" />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeader}>THIS MONTH</Text>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { borderColor: '#FFF9C4' }]}>
              <Icon name="briefcase-outline" size={24} color="#FBC02D" />
            </View>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Task Days</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { borderColor: '#FFF9C4' }]}>
              <Icon name="calendar-blank-outline" size={24} color="#2D6A4F" />
            </View>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Leave Days</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { borderColor: '#FFF9C4' }]}>
              <Icon name="check-circle-outline" size={24} color="#FBC02D" />
            </View>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Working Days</Text>
          </View>
        </View>

        <Text style={styles.sectionHeader}>GENERAL</Text>
        <TouchableOpacity style={styles.listItem} onPress={() => setShowEarningsModal(true)}>
          <View style={styles.listIconContainer}>
            <Icon name="currency-usd" size={24} color="#FBC02D" />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={styles.listTitle}>My Earnings</Text>
            <Text style={styles.listSubtitle}>View your payslips</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#748c94" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem} onPress={() => Alert.alert('Appearance', 'Theme settings coming soon.')}>
          <View style={styles.listIconContainer}>
            <Icon name="moon-waning-crescent" size={24} color="#FBC02D" />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={styles.listTitle}>Appearance</Text>
            <Text style={styles.listSubtitle}>System</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>System</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionHeader}>LEGAL & ABOUT</Text>
        <TouchableOpacity style={styles.listItem} onPress={() => setShowAboutModal(true)}>
          <View style={styles.listIconContainer}>
            <Icon name="information-outline" size={24} color="#FBC02D" />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={styles.listTitle}>About Saranda</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#748c94" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, { borderBottomWidth: 0 }]} onPress={() => setShowTermsModal(true)}>
          <View style={styles.listIconContainer}>
            <Icon name="file-document-outline" size={24} color="#FBC02D" />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={styles.listTitle}>Terms & Conditions</Text>
          </View>
          <Icon name="chevron-right" size={24} color="#748c94" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, { borderBottomWidth: 0, marginTop: 10 }]} onPress={logout}>
          <View style={[styles.listIconContainer, { backgroundColor: '#FEE2E2' }]}>
            <Icon name="logout" size={24} color="#EF4444" />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={[styles.listTitle, { color: '#EF4444' }]}>Logout</Text>
          </View>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>

      <Modal
        visible={showEarningsModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowEarningsModal(false)}
      >
        <SafeAreaView style={styles.earningsContainer} edges={['top']}>
          <View style={styles.earningsHeaderCard}>
            <View style={styles.earningsTopRow}>
              <TouchableOpacity onPress={() => setShowEarningsModal(false)} style={styles.backBtn}>
                <Icon name="arrow-left" size={24} color="#111" />
              </TouchableOpacity>
              <Text style={styles.earningsTitle}>My Earnings</Text>
              <View style={{ width: 40 }} />
            </View>

            <View style={styles.totalEarningsRow}>
              <Icon name="wallet-outline" size={24} color="#FFF" />
              <Text style={styles.totalEarningsLabel}>Total Earnings</Text>
            </View>
            <Text style={styles.totalEarningsAmount}>₹{earningsData.totalEarnings}</Text>

            <View style={styles.earningsStatsRow}>
              <View style={styles.earningsStat}>
                <View style={styles.statTextCol}>
                  <Text style={styles.statSmallLabel}>Months Worked</Text>
                  <Text style={styles.statSmallValue}>{earningsData.totalMonths}</Text>
                </View>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.earningsStatRight}>
                <Text style={styles.statSmallLabel}>Avg Monthly</Text>
                <Text style={styles.statSmallValue}>₹{earningsData.avgMonthly}</Text>
              </View>
            </View>
          </View>

          <View style={styles.payslipsSection}>
            <Text style={styles.payslipsTitle}>MONTHLY PAYSLIPS</Text>

            <View style={styles.payslipsEmpty}>
              <Icon name="cash-remove" size={80} color="#6B7280" />
              <Text style={styles.payslipsEmptyTitle}>No payslips yet</Text>
              <Text style={styles.payslipsEmptySub}>
                Your monthly earnings will appear here once you have attendance records.
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </Modal>

      <AboutModal visible={showAboutModal} onClose={() => setShowAboutModal(false)} />
      <TermsModal visible={showTermsModal} onClose={() => setShowTermsModal(false)} />

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowEditModal(false)}
      >
        <SafeAreaView style={styles.modalContainer} edges={['top']}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowEditModal(false)} style={styles.modalCloseBtn}>
              <Icon name="close" size={24} color="#111" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={() => {
              setProfileName(editName);
              setProfileEmail(editEmail);
              setShowEditModal(false);
            }}>
              <Text style={styles.modalSaveBtn}>Save</Text>
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.textInput}
                value={editName}
                onChangeText={setEditName}
                placeholder="Enter your name"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput
                style={styles.textInput}
                value={editEmail}
                onChangeText={setEditEmail}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9'
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E20'
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 30
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFF9C4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#7CB342'
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FBC02D'
  },
  avatarImage: {
    width: 60,
    height: 60,
    borderRadius: 30
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#FBC02D',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF'
  },
  profileInfo: {
    flex: 1
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 2
  },
  profileRole: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2D6A4F',
    marginBottom: 2
  },
  profileEmail: {
    fontSize: 14,
    color: '#748c94'
  },
  editBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF9C4',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFF9C4'
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2D6A4F',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 30
  },
  statItem: {
    flex: 1,
    alignItems: 'center'
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 4
  },
  statLabel: {
    fontSize: 12,
    color: '#2D6A4F'
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#FFF9C4',
    marginBottom: 8
  },
  listIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFF9C4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16
  },
  listTextContainer: {
    flex: 1
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B5E20'
  },
  listSubtitle: {
    fontSize: 14,
    color: '#2D6A4F',
    marginTop: 2
  },
  badge: {
    backgroundColor: '#FFF9C4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B5E20'
  },
  earningsContainer: {
    flex: 1,
    backgroundColor: '#FAFAFA'
  },
  earningsHeaderCard: {
    backgroundColor: '#7CB342',
    borderRadius: 32,
    padding: 24,
    marginHorizontal: 16,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4
  },
  earningsTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8
  },
  earningsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111'
  },
  totalEarningsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4
  },
  totalEarningsLabel: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8
  },
  totalEarningsAmount: {
    color: '#FFF',
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 32
  },
  earningsStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8
  },
  earningsStat: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  earningsStatRight: {
    flex: 1,
    alignItems: 'center'
  },
  statTextCol: {
    alignItems: 'center'
  },
  statSmallLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    marginBottom: 2
  },
  statSmallValue: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold'
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 16
  },
  payslipsSection: {
    padding: 24,
    flex: 1
  },
  payslipsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#6B7280',
    letterSpacing: 1,
    marginBottom: 32
  },
  payslipsEmpty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 60
  },
  payslipsEmptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8
  },
  payslipsEmptySub: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFF'
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F8E9'
  },
  modalCloseBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F8E9',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111'
  },
  modalContent: {
    padding: 24
  },
  modalText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#4B5563',
    marginBottom: 20
  },
  aboutLogoContainer: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16
  },
  aboutAppName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginTop: 16
  },
  aboutAppVersion: {
    fontSize: 14,
    color: '#748c94',
    marginTop: 4
  },
  termsHeading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 8
  },
  modalSaveBtn: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FBC02D'
  },
  inputGroup: {
    marginBottom: 20
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1B5E20',
    marginBottom: 8
  },
  textInput: {
    backgroundColor: '#F1F8E9',
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#111',
    borderWidth: 1,
    borderColor: '#FFF9C4'
  }
});
