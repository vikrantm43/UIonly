import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_DOCTORS } from '../../src/data/mockDoctors';

export default function CheckoutScreen() {
  const { doctorId, slot } = useLocalSearchParams<{ doctorId: string; slot: string }>();
  const router = useRouter();
  const doctor = MOCK_DOCTORS.find((d) => d.id === doctorId) || MOCK_DOCTORS[0];

  const handlePay = () => {
    router.replace({
      pathname: '/booking/success',
      params: { doctorName: doctor.name, slot: slot || '10:30 AM', fee: String(doctor.fee) },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Appointment Summary</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Doctor</Text>
          <Text style={styles.val}>{doctor.name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Specialty</Text>
          <Text style={styles.val}>{doctor.specialty}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Slot</Text>
          <Text style={styles.val}>Today, {slot}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Mode</Text>
          <Text style={styles.val}>Online Video Call</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total Payable</Text>
          <Text style={styles.totalVal}>₹{doctor.fee}</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="shield-checkmark" size={18} color="#0F766E" />
        <Text style={styles.infoText}>Demo Mode: Tapping Pay simulates a completed Razorpay UPI payment.</Text>
      </View>

      <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
        <Text style={styles.payBtnText}>Pay ₹{doctor.fee} (UPI / Card)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F8FAFC' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 18, borderWidth: 1, borderColor: '#E2E8F0' },
  heading: { fontSize: 17, fontWeight: '700', color: '#0F172A', marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { fontSize: 14, color: '#64748B' },
  val: { fontSize: 14, fontWeight: '600', color: '#0F172A' },
  divider: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 10 },
  totalLabel: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  totalVal: { fontSize: 18, fontWeight: '700', color: '#0F766E' },
  infoBox: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#CCFBF1', padding: 12, borderRadius: 10, marginTop: 16 },
  infoText: { flex: 1, fontSize: 12.5, color: '#0F766E', fontWeight: '500' },
  payBtn: { marginTop: 24, backgroundColor: '#0F766E', paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  payBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
