import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function RecordsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>E-Prescriptions</Text>
      <TouchableOpacity
        style={styles.card}
        onPress={() => Alert.alert('E-Prescription', 'PDF viewer opens here in the production app.')}
      >
        <View style={styles.iconBox}>
          <Ionicons name="document-text" size={24} color="#0F766E" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.docName}>Dr. Rajesh Kulkarni</Text>
          <Text style={styles.meta}>General Physician • 12 Dec 2026</Text>
          <Text style={styles.diag}>Diagnosis: Seasonal Viral Fever</Text>
        </View>
        <Ionicons name="download-outline" size={20} color="#0F766E" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16 },
  title: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF',
    borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#E2E8F0',
  },
  iconBox: {
    width: 44, height: 44, borderRadius: 10, backgroundColor: '#CCFBF1',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  docName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  meta: { fontSize: 12, color: '#64748B', marginTop: 2 },
  diag: { fontSize: 12.5, color: '#0F766E', fontWeight: '600', marginTop: 4 },
});
