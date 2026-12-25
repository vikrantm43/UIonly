import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function BookingSuccessScreen() {
  const { doctorName, slot, fee } = useLocalSearchParams<{ doctorName: string; slot: string; fee: string }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="checkmark" size={44} color="#FFFFFF" />
      </View>
      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.sub}>
        Your online video consultation with {doctorName} is scheduled for Today, {slot}.
      </Text>
      <Text style={styles.paid}>Amount Paid: ₹{fee}</Text>

      <TouchableOpacity style={styles.btn} onPress={() => router.replace('/(tabs)/appointments')}>
        <Text style={styles.btnText}>View My Bookings</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.linkBtn} onPress={() => router.replace('/(tabs)')}>
        <Text style={styles.linkText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', padding: 24 },
  iconCircle: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#0F766E', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#0F172A' },
  sub: { fontSize: 14.5, color: '#475569', textAlign: 'center', marginTop: 10, lineHeight: 22 },
  paid: { fontSize: 15, fontWeight: '700', color: '#0F766E', marginTop: 14 },
  btn: { width: '100%', backgroundColor: '#0F766E', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 32 },
  btnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  linkBtn: { marginTop: 16 },
  linkText: { color: '#64748B', fontSize: 14, fontWeight: '600' },
});
