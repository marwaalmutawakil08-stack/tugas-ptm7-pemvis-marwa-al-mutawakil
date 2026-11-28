import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { FOOD_DATA } from '../../constants/foodData';

export default function KatalogScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFood = FOOD_DATA.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Cari nama makanan..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlatList
        data={filteredFood}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/detail/${item.id}`)}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.price}>Rp {item.price.toLocaleString('id-ID')}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 16 },
  searchInput: { backgroundColor: '#FFF', padding: 12, borderRadius: 8, marginBottom: 14, borderWidth: 1, borderColor: '#DDD' },
  card: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 10, marginBottom: 12, overflow: 'hidden', elevation: 2 },
  image: { width: 100, height: 110 },
  info: { flex: 1, padding: 10, justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: 'bold' },
  category: { fontSize: 12, color: '#FF6B00', marginVertical: 2 },
  desc: { fontSize: 12, color: '#666' },
  price: { fontSize: 14, fontWeight: 'bold', color: '#222', marginTop: 4 },
});