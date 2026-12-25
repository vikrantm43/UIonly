import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_DOCTORS } from '../../src/data/mockDoctors';

export default function DoctorProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const doctor = MOCK_DOCTORS.find((d) => d.id === id) || MOCK_DOCTORS[0];
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleContinue = () => {
    if (!selectedSlot) return;
    router.push({
      pathname: '/booking/checkout',
      params: { doctorId: doctor.id, slot: selectedSlot },
    });
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{doctor.name.split(' ')[1]?.[0] || 'D'}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{doctor.name}</Text>
              <Text style={styles.specialty}>{doctor.specialty}</Text>
              <Text style={styles.qual}>{doctor.qualifications}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{doctor.experience}</Text>
              <Text style={styles.statLbl}>Experience</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>⭐ {doctor.rating}</Text>
              <Text style={styles.statLbl}>{doctor.reviews} Reviews</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>₹{doctor.fee}</Text>
              <Text style={styles.statLbl}>Online Fee</Text>
            </View>
          </View>

          <View style={styles.infoLine}>
            <Ionicons name="shield-checkmark-outline" size={16} color="#0F766E" />
            <Text style={styles.infoText}>Verified Reg No: {doctor.regNo}</Text>
          </View>
          <View style={styles.infoLine}>
            <Ionicons name="language-outline" size={16} color="#64748B" />
            <Text style={styles.infoText}>Speaks: {doctor.languages}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Morning Slots (Today)</Text>
        <View style={styles.slotGrid}>
          {doctor.slots.morning.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <TouchableOpacity
                key={slot}
                style={[styles.slotChip, active && styles.slotChipActive]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text style={[styles.slotText, active && styles.slotTextActive]}>{slot}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 18 }]}>Evening Slots (Today)</Text>
        <View style={styles.slotGrid}>
          {doctor.slots.evening.map((slot) => {
            const active = selectedSlot === slot;
            return (
              <TouchableOpacity
                key={slot}
                style={[styles.slotChip, active && styles.slotChipActive]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text style={[styles.slotText, active && styles.slotTextActive]}>{slot}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.bookBtn, !selectedSlot && styles.bookBtnDisabled]}
          disabled={!selectedSlot}
          onPress={handleContinue}
        >
          <Text style={styles.bookBtnText}>
            {selectedSlot ? `Book ${selectedSlot} • ₹${doctor.fee}` : 'Select a Time Slot'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16, paddingBottom: 100 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#CCFBF1', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  avatarText: { fontSize: 24, fontWeight: '700', color: '#0F766E' },
  name: { fontSize: 19, fontWeight: '700', color: '#0F172A' },
  specialty: { fontSize: 13.5, color: '#0F766E', fontWeight: '600', marginTop: 2 },
  qual: { fontSize: 12.5, color: '#64748B', marginTop: 2 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#F1F5F9', marginBottom: 12 },
  statBox: { alignItems: 'center', flex: 1 },
  statVal: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  statLbl: { fontSize: 11, color: '#64748B', marginTop: 2 },
  infoLine: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  infoText: { fontSize: 13, color: '#475569' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 10 },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slotChip: { width: '31%', paddingVertical: 12, borderRadius: 10, borderWidth: 1, borderColor: '#CBD5E1', backgroundColor: '#FFFFFF', alignItems: 'center' },
  slotChipActive: { backgroundColor: '#0F766E', borderColor: '#0F766E' },
  slotText: { fontSize: 12.5, fontWeight: '600', color: '#1E293B' },
  slotTextActive: { color: '#FFFFFF' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E2E8F0' },
  bookBtn: { backgroundColor: '#0F766E', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  bookBtnDisabled: { backgroundColor: '#94A3B8' },
  bookBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
