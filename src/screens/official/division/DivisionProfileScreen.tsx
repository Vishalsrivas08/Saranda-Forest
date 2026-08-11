import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useAuth } from '../../../context/AuthContext';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';
import { AboutModal } from '../../../components/modals/AboutModal';
import { TermsModal } from '../../../components/modals/TermsModal';

export default function DivisionProfileScreen() {
  const { user, logout } = useAuth();
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [editName, setEditName] = useState(user?.name || 'Division Commander');
  const [editEmail, setEditEmail] = useState(user?.email || 'division@saranda.gov.in');
  
  const profileName = user?.name || editName;
  const profileEmail = user?.email || editEmail;
  const initial = profileName.charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.title}>Division Profile</Text>
        </View>

        <View style={styles.profileCard}>
          <TouchableOpacity onPress={() => setShowEditModal(true)}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initial}</Text>
              <View style={styles.avatarEditBadge}>
                <Icon name="camera" size={12} color={Colors.white} />
              </View>
            </View>
          </TouchableOpacity>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profileName}</Text>
            <Text style={styles.profileRole}>DIVISION OFFICER •</Text>
            <Text style={styles.profileEmail}>{profileEmail}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => setShowEditModal(true)}>
            <Icon name="pencil" size={16} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionHeader}>JURISDICTION INFO</Text>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="map-marker-radius" size={24} color={Colors.primary} />
            </View>
            <Text style={styles.statValue}>HQ Division</Text>
            <Text style={styles.statLabel}>Division Name</Text>
          </View>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="account-group" size={24} color={Colors.primaryLight} />
            </View>
            <Text style={styles.statValue}>4</Text>
            <Text style={styles.statLabel}>Total Ranges</Text>
          </View>
          <View style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <Icon name="forest" size={24} color={Colors.accent} />
            </View>
            <Text style={styles.statValue}>Central</Text>
            <Text style={styles.statLabel}>Zone</Text>
          </View>
        </View>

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

        <TouchableOpacity style={styles.listItem} onPress={() => setShowTermsModal(true)}>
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
      <Modal visible={showEditModal} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowEditModal(false)}>
        <SafeAreaView style={styles.modalContainer} edges={['top']}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowEditModal(false)} style={styles.modalCloseBtn}>
              <Icon name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={() => setShowEditModal(false)}>
              <Text style={styles.modalSaveBtn}>Save</Text>
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput style={styles.textInput} value={editName} onChangeText={setEditName} />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput style={styles.textInput} value={editEmail} onChangeText={setEditEmail} keyboardType="email-address" autoCapitalize="none" />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { padding: Theme.spacing.l, paddingBottom: 100 },
  header: { marginBottom: Theme.spacing.l },
  title: { fontSize: Theme.typography.sizes.title, fontWeight: 'bold', color: Colors.primaryDark },
  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, padding: Theme.spacing.l, borderRadius: Theme.borderRadius.xl, marginBottom: Theme.spacing.xl, ...Theme.shadows.light },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: Colors.surfaceLight, justifyContent: 'center', alignItems: 'center', marginRight: Theme.spacing.m, borderWidth: 1, borderColor: Colors.accent },
  avatarText: { fontSize: Theme.typography.sizes.xxl, fontWeight: 'bold', color: Colors.primary },
  avatarEditBadge: { position: 'absolute', bottom: -4, right: -4, backgroundColor: Colors.primary, width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: Colors.white },
  profileInfo: { flex: 1 },
  profileName: { fontSize: Theme.typography.sizes.xl, fontWeight: 'bold', color: Colors.primaryDark, marginBottom: 2 },
  profileRole: { fontSize: Theme.typography.sizes.s, fontWeight: '600', color: Colors.primaryLight, marginBottom: 2 },
  profileEmail: { fontSize: Theme.typography.sizes.m, color: Colors.placeholder },
  editBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.surfaceLight, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  sectionHeader: { fontSize: Theme.typography.sizes.s, fontWeight: 'bold', color: Colors.primaryLight, letterSpacing: 1, marginBottom: Theme.spacing.m, marginLeft: 4, marginTop: Theme.spacing.m },
  statsCard: { flexDirection: 'row', backgroundColor: Colors.white, padding: Theme.spacing.m, borderRadius: Theme.borderRadius.l, marginBottom: Theme.spacing.xl, ...Theme.shadows.light },
  statItem: { flex: 1, alignItems: 'center', paddingHorizontal: Theme.spacing.s },
  statIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.surfaceLight, justifyContent: 'center', alignItems: 'center', marginBottom: Theme.spacing.s },
  statValue: { fontSize: Theme.typography.sizes.m, fontWeight: 'bold', color: Colors.text, marginBottom: 2, textAlign: 'center' },
  statLabel: { fontSize: Theme.typography.sizes.xs, color: Colors.placeholder, textAlign: 'center' },
  listItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: Theme.spacing.m, borderBottomWidth: 1, borderBottomColor: Colors.border },
  listIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.surfaceLight, justifyContent: 'center', alignItems: 'center', marginRight: Theme.spacing.m },
  listTextContainer: { flex: 1 },
  listTitle: { fontSize: Theme.typography.sizes.m, fontWeight: '600', color: Colors.text },
  modalContainer: { flex: 1, backgroundColor: Colors.background },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Theme.spacing.l, borderBottomWidth: 1, borderBottomColor: Colors.border, backgroundColor: Colors.white },
  modalCloseBtn: { padding: 4 },
  modalTitle: { fontSize: Theme.typography.sizes.l, fontWeight: 'bold', color: Colors.text },
  modalSaveBtn: { fontSize: Theme.typography.sizes.m, fontWeight: 'bold', color: Colors.primary, padding: 4 },
  modalContent: { padding: Theme.spacing.l },
  inputGroup: { marginBottom: Theme.spacing.l },
  inputLabel: { fontSize: Theme.typography.sizes.s, fontWeight: '600', color: Colors.text, marginBottom: Theme.spacing.s },
  textInput: { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.border, borderRadius: Theme.borderRadius.m, padding: Theme.spacing.m, fontSize: Theme.typography.sizes.m, color: Colors.text }
});
