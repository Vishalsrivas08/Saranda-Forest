import React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/Colors';
import { Theme } from '../../constants/Theme';

interface TermsModalProps {
  visible: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ visible, onClose }) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer} edges={['top']}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={onClose} style={styles.modalCloseBtn}>
            <Icon name="close" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Terms & Conditions</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView contentContainerStyle={styles.modalContent}>
          <Text style={styles.termsHeading}>1. Acceptance of Terms</Text>
          <Text style={styles.modalText}>
            By accessing and using this application, you accept and agree to be bound by the terms and provisions of this agreement.
          </Text>
          <Text style={styles.termsHeading}>2. Privacy and Data Handling</Text>
          <Text style={styles.modalText}>
            We are committed to protecting your privacy. Any personal information provided by you will be used strictly for the purpose of managing bookings and improving park services.
          </Text>
          <Text style={styles.termsHeading}>3. Usage Responsibilities</Text>
          <Text style={styles.modalText}>
            Users are expected to use the app responsibly. Any unauthorized access to the official portal or tampering with app functionality will result in immediate suspension.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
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
  modalTitle: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
    color: Colors.text,
  },
  modalContent: {
    padding: Theme.spacing.l,
  },
  modalText: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textSecondary,
    marginBottom: Theme.spacing.l,
  },
  termsHeading: {
    fontSize: Theme.typography.sizes.l,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginBottom: Theme.spacing.s,
  },
});
