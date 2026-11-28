import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '../context/CartContext';

export default function CheckoutScreen() {
  const { cart, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirmOrder = () => {
    setIsSuccess(true);
    clearCart();
  };

  if (isSuccess) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.successIcon}>✅</Text>
        <Text style={styles.successTitle}>Pesanan Berhasil Dibuat!</Text>
        <Text style={styles.successDesc}>Terima kasih telah memesan di RasaNusantara. Makananmu sedang disiapkan.</Text>
        <TouchableOpacity style={styles.homeBtn} onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.btnText}>Kembali ke Beranda</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ringkasan Pesanan</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.itemName}>{item.name} (x{item.quantity})</Text>
            <Text style={styles.itemPrice}>Rp {(item.price * item.quantity).toLocaleString('id-ID')}</Text>
          </View>
        )}
      />

      <View style={styles.summaryBox}>
        <Text style={styles.totalLabel}>Total Pembayaran:</Text>
        <Text style={styles.totalValue}>Rp {totalPrice.toLocaleString('id-ID')}</Text>

        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirmOrder}>
          <Text style={styles.btnText}>Konfirmasi & Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFF', padding: 12, borderRadius: 8, marginBottom: 8 },
  itemName: { fontSize: 15 },
  itemPrice: { fontSize: 15, fontWeight: 'bold' },
  summaryBox: { backgroundColor: '#FFF', padding: 16, borderRadius: 10, marginTop: 10, elevation: 3 },
  totalLabel: { fontSize: 14, color: '#666' },
  totalValue: { fontSize: 22, fontWeight: 'bold', color: '#FF6B00', marginVertical: 8 },
  confirmBtn: { backgroundColor: '#2E7D32', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
  successContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#FFF' },
  successIcon: { fontSize: 60, marginBottom: 16 },
  successTitle: { fontSize: 22, fontWeight: 'bold', color: '#2E7D32', marginBottom: 8 },
  successDesc: { fontSize: 15, color: '#555', textAlign: 'center', marginBottom: 24 },
  homeBtn: { backgroundColor: '#FF6B00', paddingVertical: 14, paddingHorizontal: 24, borderRadius: 8 },
});