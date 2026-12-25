import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AppointmentsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Upcoming Consultation</Text>
      <View style={styles.card}>
        <View style={styles.statusRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>CONFIRMED</Text>
          </View>
          <Text style={styles.mode}>Video Call</Text>
        </View>
        <Text style={styles.name}>Dr. Ananya Sharma</Text>
        <Text style={styles.spec}>Dermatologist • MBBS, MD</Text>
        <View style={styles.timeRow}>
          <Ionicons name="calendar-outline" size={16} color="#0F766E" />
          <Text style={styles.timeText}>Today, 10:30 AM (15 mins)</Text>
        </View>
        <TouchableOpacity
          style={styles.joinBtn}
          onPress={() => Alert.alert('Video Consultation', 'In the full version, this opens the live 100ms / Agora video call room.')}
        >
          <Ionicons name="videocam-outline" size={18} color="#FFFFFF" />
          <Text style={styles.joinBtnText}>Join Video Call</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Past Consultations</Text>
      <View style={styles.card}>
        <View style={styles.statusRow}>
          <View style={[styles.badge, { backgroundColor: '#F1F5F9' }]}>
            <Text style={[styles.badgeText, { color: '#475569' }]}>COMPLETED</Text>
          </View>
          <Text style={styles.mode}>₹400 Paid</Text>
        </View>
        <Text style={styles.name}>Dr. Rajesh Kulkarni</Text>
        <Text style={styles.spec}>General Physician • 12 Dec 2026</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 10 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 12 },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  badge: { backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#166534' },
  mode: { fontSize: 12, color: '#64748B', fontWeight: '600' },
  name: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  spec: { fontSize: 13, color: '#64748B', marginTop: 2 },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  timeText: { fontSize: 13.5, fontWeight: '600', color: '#0F766E' },
  joinBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#0F766E', borderRadius: 10, paddingVertical: 12, marginTop: 14,
  },
  joinBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});
