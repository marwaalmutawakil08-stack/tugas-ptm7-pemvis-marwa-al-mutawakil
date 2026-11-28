import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FOOD_DATA } from '../../constants/foodData';
import { useCart } from '../../context/CartContext';

export default function DetailMakananScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const food = FOOD_DATA.find((item) => item.id === id);

  if (!food) {
    return (
      <View style={styles.center}>
        <Text>Makanan tidak ditemukan!</Text>
      </View>
    );
  }

  const handleAdd = () => {
    addToCart(food);
    Alert.alert('Berhasil', `${food.name} ditambahkan ke keranjang!`);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: food.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.category}>{food.category}</Text>
        <Text style={styles.name}>{food.name}</Text>
        <Text style={styles.price}>Rp {food.price.toLocaleString('id-ID')}</Text>
        <Text style={styles.descTitle}>Deskripsi Makanan</Text>
        <Text style={styles.desc}>{food.description}</Text>

        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.btnText}>+ Tambah ke Keranjang</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.checkoutBtn} onPress={() => { addToCart(food); router.push('/checkout'); }}>
          <Text style={styles.btnText}>Pesan Sekarang (Checkout)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 250 },
  content: { padding: 20 },
  category: { color: '#FF6B00', fontWeight: 'bold', fontSize: 14 },
  name: { fontSize: 24, fontWeight: 'bold', marginVertical: 6 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#2E7D32', marginBottom: 16 },
  descTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  desc: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 24 },
  addBtn: { backgroundColor: '#FF6B00', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  checkoutBtn: { backgroundColor: '#2E7D32', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  backBtn: { backgroundColor: '#EEE', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  backText: { color: '#333', fontWeight: '600' },
});