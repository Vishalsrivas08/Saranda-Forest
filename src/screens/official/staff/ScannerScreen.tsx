import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { gateGuardApi } from '../../../services/gateGuardApi';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [torch, setTorch] = useState(false);
  const [manualCode, setManualCode] = useState('');

  if (!permission) {
    // Camera permissions are still loading.
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.message}>Loading camera...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContainer}>
          <Icon name="camera-off" size={48} color="#748c94" style={{ marginBottom: 16 }} />
          <Text style={styles.message}>We need your permission to show the camera to scan tickets and passes.</Text>
          <TouchableOpacity style={styles.permissionBtn} onPress={requestPermission}>
            <Text style={styles.permissionBtnText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const processScan = async (code: string) => {
    try {
      // 1. Verify Scan
      const response = await gateGuardApi.verifyScan(code);
      
      const ticket = response?.data?.data || response?.data || response || {};
      const visitorName = ticket.visitor_name || ticket.name || ticket.visitorName || 'Visitor';
      const category = ticket.category || ticket.type || 'Unknown';
      const ticketId = ticket.ticket_id || ticket.id || code;

      Alert.alert(
        'Ticket Verified',
        `${visitorName} - ${category}\nSelect Action:`,
        [
          { 
            text: 'Check In', 
            onPress: () => performCheckIn(ticketId, category) 
          },
          { 
            text: 'Check Out', 
            onPress: () => performCheckOut(ticketId, category) 
          },
          { 
            text: 'Cancel', 
            style: 'cancel',
            onPress: () => resetScanner()
          }
        ]
      );
    } catch (error: any) {
      console.log('API Error:', error);
      const errorMsg = error.response?.data?.message || 'Failed to verify ticket with the server.';
      Alert.alert('Verification Failed', errorMsg, [
        { text: 'OK', onPress: () => resetScanner() }
      ]);
    }
  };

  const performCheckIn = async (ticketId: string, category: string) => {
    try {
      await gateGuardApi.checkIn(ticketId, category);
      Alert.alert('Success', 'Check-in recorded successfully.', [{ text: 'OK', onPress: () => resetScanner() }]);
    } catch (error) {
      Alert.alert('Error', 'Failed to check in.', [{ text: 'OK', onPress: () => resetScanner() }]);
    }
  };

  const performCheckOut = async (ticketId: string, category: string) => {
    try {
      await gateGuardApi.checkOut(ticketId, category);
      Alert.alert('Success', 'Check-out recorded successfully.', [{ text: 'OK', onPress: () => resetScanner() }]);
    } catch (error) {
      Alert.alert('Error', 'Failed to check out.', [{ text: 'OK', onPress: () => resetScanner() }]);
    }
  };

  const resetScanner = () => {
    setScanned(false);
    setManualCode('');
  };

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    processScan(data);
  };

  const handleManualSubmit = () => {
    if (!manualCode.trim()) {
      Alert.alert('Error', 'Please enter a valid code.');
      return;
    }
    setScanned(true); // lock scanner while processing
    processScan(manualCode);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Scan Ticket</Text>
        <Text style={styles.subtitle}>Align the QR code within the frame</Text>
      </View>

      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          facing="back"
          enableTorch={torch}
          barcodeScannerSettings={{
            barcodeTypes: ["qr", "pdf417", "aztec", "code128", "code39", "code93", "ean13", "ean8", "upc_e", "itf14"],
          }}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        />
        {/* Overlay moved outside CameraView */}
        <View style={styles.overlay}>
          <TouchableOpacity 
            style={styles.torchBtn} 
            onPress={() => setTorch(!torch)}
          >
            <Icon name={torch ? "flashlight-off" : "flashlight"} size={24} color="#FFF" />
          </TouchableOpacity>

          <View style={styles.scanTarget}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
        </View>
      </View>

      <View style={styles.manualEntryContainer}>
        <Text style={styles.manualLabel}>OR ENTER CODE MANUALLY</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="e.g. S-123456"
            placeholderTextColor="#748c94"
            value={manualCode}
            onChangeText={setManualCode}
            autoCapitalize="characters"
          />
          <TouchableOpacity style={styles.submitBtn} onPress={handleManualSubmit}>
            <Icon name="arrow-right" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F8E9'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32
  },
  message: {
    textAlign: 'center',
    fontSize: 16,
    color: '#2D6A4F',
    marginBottom: 24,
    lineHeight: 24
  },
  permissionBtn: {
    backgroundColor: '#FBC02D',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8
  },
  permissionBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E20'
  },
  subtitle: {
    fontSize: 16,
    color: '#2D6A4F',
    marginTop: 4
  },
  cameraContainer: {
    flex: 1,
    marginHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000'
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  torchBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },
  scanTarget: {
    width: 250,
    height: 250,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#FFF',
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 16
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 16
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 16
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 16
  },
  manualEntryContainer: {
    padding: 24,
    paddingBottom: 48 // Extra padding for tab bar
  },
  manualLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2D6A4F',
    letterSpacing: 1,
    marginBottom: 12
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  input: {
    flex: 1,
    backgroundColor: '#FFF',
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1B5E20',
    borderWidth: 1,
    borderColor: '#FFF9C4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2
  },
  submitBtn: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#FBC02D',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FBC02D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4
  }
});
