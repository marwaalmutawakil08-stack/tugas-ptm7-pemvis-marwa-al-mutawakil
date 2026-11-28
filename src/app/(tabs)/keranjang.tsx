import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '../../context/CartContext';

export default function KeranjangScreen() {
  const { cart, updateQuantity, removeFromCart, totalPrice } = useCart();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Keranjang belanja masih kosong.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>Harga: Rp {item.price.toLocaleString('id-ID')}</Text>
                  <Text style={styles.subtotal}>
                    Subtotal: Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </Text>
                </View>

                <View style={styles.actions}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, -1)}>
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyNum}>{item.quantity}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, 1)}>
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.delBtn} onPress={() => removeFromCart(item.id)}>
                    <Text style={styles.delText}>Hapus</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />

          <View style={styles.footer}>
            <Text style={styles.total}>Total Harga: Rp {totalPrice.toLocaleString('id-ID')}</Text>
            <TouchableOpacity style={styles.checkoutBtn} onPress={() => router.push('/checkout')}>
              <Text style={styles.checkoutText}>Lanjut ke Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 16 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#777' },
  card: { backgroundColor: '#FFF', padding: 14, borderRadius: 10, marginBottom: 10, elevation: 2 },
  info: { marginBottom: 10 },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { fontSize: 13, color: '#666' },
  subtotal: { fontSize: 14, fontWeight: 'bold', color: '#FF6B00', marginTop: 2 },
  actions: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { backgroundColor: '#EEE', width: 30, height: 30, justifyContent: 'center', alignItems: 'center', borderRadius: 6 },
  qtyText: { fontSize: 18, fontWeight: 'bold' },
  qtyNum: { marginHorizontal: 12, fontSize: 16, fontWeight: 'bold' },
  delBtn: { marginLeft: 'auto', backgroundColor: '#FFEBEE', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  delText: { color: '#D32F2F', fontWeight: 'bold' },
  footer: { backgroundColor: '#FFF', padding: 16, borderRadius: 10, elevation: 4 },
  total: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  checkoutBtn: { backgroundColor: '#FF6B00', padding: 14, borderRadius: 8, alignItems: 'center' },
  checkoutText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});