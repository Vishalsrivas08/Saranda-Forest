import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Modal, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../../constants/Colors';
import { Theme } from '../../../constants/Theme';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

const INITIAL_ASSETS = [
  { id: 11, name: 'Vehicle', description: 'Four-wheeler vehicles for departmental use.', status: 'Assigned', assignee: 'Ranger Smith' },
  { id: 12, name: 'Two-wheeler', description: 'Motorcycles or scooters for field staff.', status: 'Available', assignee: null },
  { id: 13, name: 'Desktop', description: 'Desktop computer systems for office work.', status: 'In Use', assignee: 'Office HQ' },
  { id: 14, name: 'Laptop', description: 'Portable computers for professional use.', status: 'Available', assignee: null },
  { id: 15, name: 'Printer', description: 'Paper printing/scanning equipment.', status: 'In Use', assignee: 'Office HQ' },
  { id: 16, name: 'CCTV Camera', description: 'Surveillance equipment.', status: 'Maintenance', assignee: null },
  { id: 17, name: 'Office Table', description: 'Offices Table', status: 'Available', assignee: null },
  { id: 18, name: 'Office Chair', description: 'High-quality chairs for office personnel.', status: 'Assigned', assignee: 'Staff A' },
  { id: 19, name: 'Chairs', description: 'Standard seating chairs.', status: 'Available', assignee: null },
  { id: 21, name: 'Matress', description: 'Mattresses for beds.', status: 'Available', assignee: null },
  { id: 22, name: 'Centre Table', description: 'Table for lounge/waiting area/guest house.', status: 'Available', assignee: null },
  { id: 23, name: 'AC', description: 'Air conditioning units.', status: 'Maintenance', assignee: null },
  { id: 24, name: 'Ceiling Fan', description: 'Standard ceiling fans.', status: 'Available', assignee: null },
  { id: 25, name: 'Drone', description: 'For monitoring and record keeping purpose', status: 'Assigned', assignee: 'Patrol Team B' },
  { id: 26, name: 'Camera', description: '-', status: 'Available', assignee: null },
  { id: 27, name: 'Tab', description: 'Electronics Item', status: 'Assigned', assignee: 'Guard D' },
  { id: 28, name: 'Sofa Set', description: 'Furniture', status: 'Available', assignee: null },
  { id: 29, name: 'FAN', description: '-', status: 'Available', assignee: null },
  { id: 30, name: 'Almirah', description: 'Steel, Wooden etc', status: 'In Use', assignee: 'Storage Room' },
  { id: 31, name: 'Rack', description: 'For storage and cataloguing - Steel, Wooden etc', status: 'Available', assignee: null },
  { id: 32, name: 'Dining Table', description: 'Steel, Wooden, Glass etc', status: 'Available', assignee: null },
  { id: 33, name: 'Study Table', description: '-', status: 'Available', assignee: null },
  { id: 34, name: 'Bench', description: '-', status: 'Available', assignee: null },
  { id: 35, name: 'Table', description: '-', status: 'Available', assignee: null },
  { id: 36, name: 'Digital Podium', description: '-', status: 'Available', assignee: null },
  { id: 37, name: 'Display Panel', description: 'Big Display Screens', status: 'Maintenance', assignee: null },
  { id: 38, name: 'TV', description: '-', status: 'Available', assignee: null },
  { id: 39, name: 'Ceiling Light', description: '-', status: 'Available', assignee: null },
  { id: 40, name: 'Speaker', description: '-', status: 'Assigned', assignee: 'Event Hall' },
];

export default function DivisionAssetsScreen() {
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selectedAsset, setSelectedAsset] = useState<any>(null);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAssetName, setNewAssetName] = useState('');
  const [newAssetDesc, setNewAssetDesc] = useState('');

  const filteredAssets = assets.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || a.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return Colors.success;
      case 'Assigned': return Colors.primary;
      case 'In Use': return Colors.accent;
      case 'Maintenance': return Colors.warning;
      default: return Colors.placeholder;
    }
  };

  const renderAssetCard = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.card} onPress={() => setSelectedAsset(item)}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardId}>ID: {item.id}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.cardName}>{item.name}</Text>
      <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>
      {item.assignee && (
        <View style={styles.assigneeRow}>
          <Icon name="account-tie" size={16} color={Colors.placeholder} />
          <Text style={styles.assigneeText}>{item.assignee}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const handleAddAsset = () => {
    if (!newAssetName) {
      Alert.alert('Error', 'Please enter an asset name');
      return;
    }
    const newId = assets.length > 0 ? Math.max(...assets.map(a => a.id)) + 1 : 1;
    const newAsset = {
      id: newId,
      name: newAssetName,
      description: newAssetDesc || '-',
      status: 'Available',
      assignee: null
    };
    setAssets([newAsset, ...assets]);
    setShowAddModal(false);
    setNewAssetName('');
    setNewAssetDesc('');
    Alert.alert('Success', 'Asset added successfully');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Asset Management</Text>
          <Text style={styles.headerSubtitle}>{assets.length} Total Assets Tracked</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => setShowAddModal(true)}>
          <Icon name="plus" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="magnify" size={24} color={Colors.placeholder} style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput}
          placeholder="Search assets by name or description..."
          placeholderTextColor={Colors.placeholder}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['All', 'Available', 'Assigned', 'In Use', 'Maintenance'].map((f) => (
            <TouchableOpacity 
              key={f}
              style={[styles.filterChip, filter === f && styles.filterChipActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredAssets}
        keyExtractor={item => item.id.toString()}
        renderItem={renderAssetCard}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Asset Management Modal */}
      <Modal
        visible={!!selectedAsset}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedAsset(null)}
      >
        {selectedAsset && (
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Manage Asset</Text>
              <TouchableOpacity onPress={() => setSelectedAsset(null)} style={styles.closeBtn}>
                <Icon name="close" size={24} color={Colors.primaryDark} />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.modalContent}>
              <View style={styles.detailCard}>
                <Text style={styles.detailId}>Asset #{selectedAsset.id}</Text>
                <Text style={styles.detailName}>{selectedAsset.name}</Text>
                <Text style={styles.detailDesc}>{selectedAsset.description}</Text>
                
                <View style={styles.statusRow}>
                  <Text style={styles.detailLabel}>Current Status:</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(selectedAsset.status) + '20', marginLeft: 8 }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(selectedAsset.status) }]}>{selectedAsset.status}</Text>
                  </View>
                </View>

                {selectedAsset.assignee && (
                  <View style={styles.statusRow}>
                    <Text style={styles.detailLabel}>Assigned To:</Text>
                    <Text style={styles.detailValue}>{selectedAsset.assignee}</Text>
                  </View>
                )}
              </View>

              <Text style={styles.sectionTitle}>Update Status</Text>
              <View style={styles.actionGrid}>
                {['Available', 'Assigned', 'In Use', 'Maintenance'].map(status => (
                  <TouchableOpacity 
                    key={status}
                    onPress={() => setSelectedAsset({ ...selectedAsset, status })}
                    style={[styles.actionBtn, selectedAsset.status === status && { backgroundColor: getStatusColor(status), borderColor: getStatusColor(status) }]}
                  >
                    <Text style={[styles.actionBtnText, selectedAsset.status === status && { color: Colors.white }]}>{status}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.submitBtn} onPress={() => {
                setAssets(prev => prev.map(a => a.id === selectedAsset.id ? selectedAsset : a));
                setSelectedAsset(null);
                Alert.alert('Success', 'Asset updated');
              }}>
                <Text style={styles.submitBtnText}>Save Changes</Text>
              </TouchableOpacity>

            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>

      {/* Add New Asset Modal */}
      <Modal visible={showAddModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)} style={styles.modalCloseBtn}>
              <Icon name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add New Asset</Text>
            <View style={{ width: 40 }} />
          </View>
          
          <ScrollView contentContainerStyle={styles.modalContent}>
            <Input
              label="Asset Name"
              placeholder="e.g. Projector"
              value={newAssetName}
              onChangeText={setNewAssetName}
            />
            
            <Input
              label="Description (Optional)"
              placeholder="e.g. Used for presentations"
              value={newAssetDesc}
              onChangeText={setNewAssetDesc}
            />

            <Button 
              title="ADD ASSET" 
              onPress={handleAddAsset} 
              style={{ marginTop: Theme.spacing.l }} 
            />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 10
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primaryDark
  },
  headerSubtitle: {
    fontSize: 16,
    color: Colors.primaryLight,
    marginTop: 4
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadows.medium,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    marginHorizontal: 20,
    marginTop: 10,
    paddingHorizontal: 16,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Theme.shadows.light
  },
  searchIcon: {
    marginRight: 10
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text
  },
  filterContainer: {
    marginTop: 16,
    paddingHorizontal: 20,
    marginBottom: 10
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary
  },
  filterText: {
    color: Colors.placeholder,
    fontWeight: '600'
  },
  filterTextActive: {
    color: Colors.white
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Theme.shadows.light
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  cardId: {
    color: Colors.placeholder,
    fontSize: 12,
    fontWeight: 'bold'
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold'
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4
  },
  cardDesc: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8
  },
  assigneeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border
  },
  assigneeText: {
    marginLeft: 6,
    fontSize: 14,
    color: Colors.primaryLight,
    fontWeight: '500'
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.primaryDark
  },
  closeBtn: {
    padding: 4
  },
  modalCloseBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    padding: 20
  },
  detailCard: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 24,
    ...Theme.shadows.light
  },
  detailId: {
    fontSize: 14,
    color: Colors.placeholder,
    fontWeight: 'bold',
    marginBottom: 4
  },
  detailName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginBottom: 8
  },
  detailDesc: {
    fontSize: 16,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginBottom: 16
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.placeholder,
    fontWeight: '600'
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginLeft: 8
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primaryDark,
    marginBottom: 16
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32
  },
  actionBtn: {
    width: '48%',
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    marginBottom: 12
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center'
  },
  submitBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold'
  }
});
