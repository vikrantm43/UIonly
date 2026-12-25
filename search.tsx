import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_DOCTORS } from '../../src/data/mockDoctors';

export default function SearchScreen() {
  const { q, specialty } = useLocalSearchParams<{ q?: string; specialty?: string }>();
  const router = useRouter();
  const [searchText, setSearchText] = useState(q || specialty || '');

  const filteredDoctors = useMemo(() => {
    const term = searchText.trim().toLowerCase();
    if (!term) return MOCK_DOCTORS;
    return MOCK_DOCTORS.filter(
      (doc) =>
        doc.name.toLowerCase().includes(term) ||
        doc.specialty.toLowerCase().includes(term) ||
        doc.keywords.some((kw) => kw.includes(term))
    );
  }, [searchText]);

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Filter by specialty, symptom, or name..."
            placeholderTextColor="#94A3B8"
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={filteredDoctors}
        contentContainerStyle={styles.list}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No doctors matched "{searchText}". Try "fever" or "skin".</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: '/doctor/[id]', params: { id: item.id } })}
          >
            <View style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name.split(' ')[1]?.[0] || 'D'}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.specialty}>{item.specialty} • {item.qualifications}</Text>
                <Text style={styles.meta}>{item.experience} • ⭐ {item.rating} ({item.reviews} reviews)</Text>
              </View>
            </View>
            <View style={styles.footer}>
              <Text style={styles.slot}>Next: {item.nextSlot}</Text>
              <View style={styles.bookTag}>
                <Text style={styles.bookTagText}>Book • ₹{item.fee}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  searchWrap: { padding: 16, paddingBottom: 8, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9',
    borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14, color: '#0F172A' },
  list: { padding: 16 },
  empty: { textAlign: 'center', color: '#64748B', marginTop: 40, fontSize: 14 },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14,
    borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#CCFBF1',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: '#0F766E' },
  name: { fontSize: 15.5, fontWeight: '700', color: '#0F172A' },
  specialty: { fontSize: 12.5, color: '#0F766E', fontWeight: '600', marginTop: 2 },
  meta: { fontSize: 12, color: '#64748B', marginTop: 2 },
  footer: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  slot: { fontSize: 12.5, color: '#334155', fontWeight: '500' },
  bookTag: { backgroundColor: '#0F766E', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  bookTagText: { color: '#FFFFFF', fontSize: 12.5, fontWeight: '600' },
});
