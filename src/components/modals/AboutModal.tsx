import React from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/Colors';
import { Theme } from '../../constants/Theme';

interface AboutModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ visible, onClose }) => {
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
          <Text style={styles.modalTitle}>About Saranda</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView contentContainerStyle={styles.modalContent}>
          <View style={styles.aboutLogoContainer}>
            <Icon name="leaf" size={64} color={Colors.primary} />
            <Text style={styles.aboutAppName}>Saranda Forest</Text>
            <Text style={styles.aboutAppVersion}>Version 1.0.0</Text>
          </View>
          <Text style={styles.modalText}>
            The Saranda Forest Eco-Tourism application is an initiative by the Forest Department to provide seamless access to safari bookings, park information, and efficient management of park entries.
          </Text>
          <Text style={styles.modalText}>
            Saranda is known for its pristine beauty, dense canopy, and rich biodiversity. We aim to preserve this natural heritage while offering a memorable experience to visitors.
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
  aboutLogoContainer: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xl,
    marginTop: Theme.spacing.m,
  },
  aboutAppName: {
    fontSize: Theme.typography.sizes.xxl,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginTop: Theme.spacing.m,
  },
  aboutAppVersion: {
    fontSize: Theme.typography.sizes.m,
    color: Colors.placeholder,
    marginTop: Theme.spacing.xs,
  },
});
