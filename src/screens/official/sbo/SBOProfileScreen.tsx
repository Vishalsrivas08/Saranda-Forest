import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Image, Modal, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useAuth } from '../../../context/AuthContext';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';
import { AboutModal } from '../../../components/modals/AboutModal';
import { TermsModal } from '../../../components/modals/TermsModal';

export default function SBOProfileScreen() {
  const { logout, user } = useAuth();
  
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [profileName, setProfileName] = useState(user?.name || 'SBO Officer');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'sbo@saranda.gov');
  const [profileAvatar, setProfileAvatar] = useState<string | null>(user?.avatar || null);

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

  const saveProfile = () => {
    setProfileName(editName);
    setProfileEmail(editEmail);
    setShowEditModal(false);
  };

  const openEditModal = () => {
    setEditName(profileName);
    setEditEmail(profileEmail);
    setShowEditModal(true);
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
              <Icon name="camera-plus" size={12} color={Colors.white} />
            </View>
          </TouchableOpacity>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profileName}</Text>
            <Text style={styles.profileRole}>SUB-BEAT OFFICER •</Text>
            <Text style={styles.profileEmail}>{profileEmail}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={openEditModal}>
            <Icon name="pencil" size={16} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeader}>JURISDICTION INFO</Text>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="map-marker-radius" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.statValue}>North</Text>
            <Text style={styles.statLabel}>Beat Name</Text>
          </View>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="account-group" size={24} color={Colors.primaryLight} />
            </View>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Guards</Text>
          </View>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="forest" size={24} color={Colors.accent} />
            </View>
            <Text style={styles.statValue}>Zone A</Text>
            <Text style={styles.statLabel}>Division</Text>
          </View>
        </View>

        <Text style={styles.sectionHeader}>GENERAL</Text>
        <TouchableOpacity style={styles.listItem} onPress={() => Alert.alert('Appearance', 'Theme settings coming soon.')}>
          <View style={styles.listIconContainer}>
            <Icon name="moon-waning-crescent" size={24} color={Colors.primary} />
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
            <Icon name="information-outline" size={24} color={Colors.primary} />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={styles.listTitle}>About Saranda</Text>
          </View>
          <Icon name="chevron-right" size={24} color={Colors.placeholder} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, { borderBottomWidth: 0 }]} onPress={() => setShowTermsModal(true)}>
          <View style={styles.listIconContainer}>
            <Icon name="file-document-outline" size={24} color={Colors.primary} />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={styles.listTitle}>Terms & Conditions</Text>
          </View>
          <Icon name="chevron-right" size={24} color={Colors.placeholder} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.listItem, { borderBottomWidth: 0, marginTop: 10 }]} onPress={logout}>
          <View style={[styles.listIconContainer, { backgroundColor: Colors.errorBg }]}>
            <Icon name="logout" size={24} color={Colors.errorText} />
          </View>
          <View style={styles.listTextContainer}>
            <Text style={[styles.listTitle, { color: Colors.errorText }]}>Logout</Text>
          </View>
        </TouchableOpacity>

      </ScrollView>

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
              <Icon name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={saveProfile}>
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
                placeholderTextColor={Colors.placeholder}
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
                placeholderTextColor={Colors.placeholder}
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
    backgroundColor: Colors.background
  },
  scrollContent: {
    padding: Theme.spacing.l,
    paddingBottom: 100,
  },
  header: {
    marginBottom: Theme.spacing.l
  },
  title: {
    fontSize: Theme.typography.sizes.title,
    fontWeight: 'bold',
    color: Colors.primaryDark
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Theme.spacing.l,
    borderRadius: Theme.borderRadius.xl,
    marginBottom: Theme.spacing.xl,
    ...Theme.shadows.light
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.m,
    borderWidth: 1,
    borderColor: Colors.accent
  },
  avatarText: {
    fontSize: Theme.typography.sizes.xxl,
    fontWeight: 'bold',
    color: Colors.primary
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
    backgroundColor: Colors.primary,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white
  },
  profileInfo: {
    flex: 1
  },
  profileName: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginBottom: 2
  },
  profileRole: {
    fontSize: Theme.typography.sizes.s,
    fontWeight: '600',
    color: Colors.primaryLight,
    marginBottom: 2
  },
  profileEmail: {
    fontSize: Theme.typography.sizes.m,
    color: Colors.placeholder
  },
  editBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border
  },
  sectionHeader: {
    fontSize: Theme.typography.sizes.s,
    fontWeight: 'bold',
    color: Colors.primaryLight,
    letterSpacing: 1,
    marginBottom: Theme.spacing.s,
    marginLeft: 4
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    padding: Theme.spacing.l,
    borderRadius: Theme.borderRadius.xl,
    marginBottom: Theme.spacing.xl,
    ...Theme.shadows.light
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
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.s
  },
  statValue: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginBottom: 4
  },
  statLabel: {
    fontSize: Theme.typography.sizes.s,
    color: Colors.primaryLight
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  listIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.m
  },
  listTextContainer: {
    flex: 1
  },
  listTitle: {
    fontSize: Theme.typography.sizes.l,
    fontWeight: '600',
    color: Colors.primaryDark
  },
  listSubtitle: {
    fontSize: Theme.typography.sizes.m,
    color: Colors.primaryLight,
    marginTop: 2
  },
  badge: {
    backgroundColor: Colors.surfaceLight,
    paddingHorizontal: Theme.spacing.s,
    paddingVertical: 6,
    borderRadius: Theme.borderRadius.m
  },
  badgeText: {
    fontSize: Theme.typography.sizes.s,
    fontWeight: '600',
    color: Colors.primaryDark
  },

  modalContainer: { flex: 1, backgroundColor: Colors.white },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.l,
    borderBottomWidth: 1,
    borderBottomColor: Colors.background,
  },
  modalCloseBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: { fontSize: Theme.typography.sizes.l, fontWeight: 'bold', color: Colors.text },
  modalSaveBtn: { fontSize: Theme.typography.sizes.l, fontWeight: 'bold', color: Colors.primary },
  modalContent: { padding: Theme.spacing.l },
  inputGroup: { marginBottom: Theme.spacing.l },
  inputLabel: { fontSize: Theme.typography.sizes.m, fontWeight: '600', color: Colors.primaryDark, marginBottom: Theme.spacing.s },
  textInput: {
    backgroundColor: Colors.background,
    height: 52,
    borderRadius: Theme.borderRadius.m,
    paddingHorizontal: Theme.spacing.m,
    fontSize: Theme.typography.sizes.l,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  }
});
