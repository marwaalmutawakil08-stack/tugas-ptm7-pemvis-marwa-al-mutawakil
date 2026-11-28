import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { FOOD_DATA } from '../../constants/foodData';

export default function BerandaScreen() {
  const router = useRouter();
  const recommendedFoods = FOOD_DATA.filter((item) => item.isRecommended);
  const categories = ['Makanan Utama', 'Minuman', 'Snack'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.appName}>🍔 RasaNusantara</Text>
        <Text style={styles.appDesc}>Pesan makanan favoritmu dengan cepat, hangat, dan praktis!</Text>
      </View>

      <Text style={styles.sectionTitle}>Kategori Menu</Text>
      <View style={styles.categoryRow}>
        {categories.map((cat, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.categoryBadge}
            onPress={() => router.push('/(tabs)/katalog')}
          >
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Rekomendasi Spesial</Text>
      {recommendedFoods.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.card}
          onPress={() => router.push(`/detail/${item.id}`)}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.foodName}>{item.name}</Text>
            <Text style={styles.foodCategory}>{item.category}</Text>
            <Text style={styles.foodPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 16 },
  banner: { backgroundColor: '#FF6B00', padding: 20, borderRadius: 12, marginBottom: 20 },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
  appDesc: { fontSize: 14, color: '#FFF', marginTop: 6 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#333' },
  categoryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  categoryBadge: { backgroundColor: '#FFF', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, elevation: 2 },
  categoryText: { fontWeight: '600', color: '#FF6B00' },
  card: { flexDirection: 'row', backgroundColor: '#FFF', borderRadius: 10, marginBottom: 12, overflow: 'hidden', elevation: 2 },
  image: { width: 90, height: 90 },
  cardContent: { padding: 12, justifyContent: 'center', flex: 1 },
  foodName: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  foodCategory: { fontSize: 12, color: '#777', marginVertical: 2 },
  foodPrice: { fontSize: 14, fontWeight: 'bold', color: '#FF6B00' },
});