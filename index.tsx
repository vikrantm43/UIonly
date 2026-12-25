import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SPECIALTIES, MOCK_DOCTORS } from '../../src/data/mockDoctors';

export default function HomeScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    router.push({ pathname: '/(tabs)/search', params: { q: query.trim() } });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Hero Banner */}
      <View style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Ionicons name="videocam" size={14} color="#0F766E" />
          <Text style={styles.heroBadgeText}>500+ Verified Doctors Online</Text>
        </View>
        <Text style={styles.heroTitle}>Consult a specialist{'\n'}from home</Text>
        <Text style={styles.heroSub}>Video & audio appointments with instant e-prescriptions</Text>
      </View>

      {/* Smart Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color="#64748B" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search symptoms (fever, rash) or doctor..."
          placeholderTextColor="#94A3B8"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color="#94A3B8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Specialties Grid */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Browse by Specialty</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/search')}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {SPECIALTIES.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.specialtyCard}
            onPress={() => router.push({ pathname: '/(tabs)/search', params: { specialty: item.name } })}
          >
            <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
              <Ionicons name={item.icon} size={24} color={item.tint} />
            </View>
            <Text style={styles.specialtyName} numberOfLines={2}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Top Rated Doctors */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Rated Doctors</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/search')}>
          <Text style={styles.seeAll}>View all</Text>
        </TouchableOpacity>
      </View>

      {MOCK_DOCTORS.slice(0, 3).map((doc) => (
        <TouchableOpacity
          key={doc.id}
          style={styles.docCard}
          onPress={() => router.push({ pathname: '/doctor/[id]', params: { id: doc.id } })}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{doc.name.split(' ')[1]?.[0] || 'D'}</Text>
          </View>
          <View style={styles.docInfo}>
            <View style={styles.docTopRow}>
              <Text style={styles.docName}>{doc.name}</Text>
              <View style={styles.ratingPill}>
                <Ionicons name="star" size={12} color="#D97706" />
                <Text style={styles.ratingText}>{doc.rating}</Text>
              </View>
            </View>
            <Text style={styles.docSpec}>{doc.specialty} • {doc.experience}</Text>
            <View style={styles.docBottomRow}>
              <Text style={styles.docSlot}>{doc.nextSlot}</Text>
              <Text style={styles.docFee}>₹{doc.fee}</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16, paddingBottom: 32 },
  heroCard: {
    backgroundColor: '#0F766E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#CCFBF1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 6,
    marginBottom: 12,
  },
  heroBadgeText: { fontSize: 12, fontWeight: '600', color: '#0F766E' },
  heroTitle: { fontSize: 22, fontWeight: '700', color: '#FFFFFF', lineHeight: 28 },
  heroSub: { fontSize: 13, color: '#CCFBF1', marginTop: 6 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: '#0F172A' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  seeAll: { fontSize: 13, color: '#0F766E', fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16 },
  specialtyCard: {
    width: '31.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  iconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  specialtyName: { fontSize: 11.5, fontWeight: '600', color: '#1E293B', textAlign: 'center' },
  docCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 20, fontWeight: '700', color: '#0F766E' },
  docInfo: { flex: 1 },
  docTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  docName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  ratingPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF3C7', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, gap: 3 },
  ratingText: { fontSize: 11, fontWeight: '700', color: '#B45309' },
  docSpec: { fontSize: 12.5, color: '#64748B', marginTop: 2 },
  docBottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  docSlot: { fontSize: 12, fontWeight: '600', color: '#0F766E' },
  docFee: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
});
