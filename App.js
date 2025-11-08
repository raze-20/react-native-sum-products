import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  // List of products
  const [products, setProducts] = useState([
    { name: 'Bolillos', qty: 2, price: 3 },
    { name: 'Pan de dulce', qty: 5, price: 8 },
  ]);

  // Calculate total
  const total = products.reduce((sum, p) => sum + p.qty * p.price, 0);

  // Update quantity or price
  const updateProduct = (index, field, value) => {
    const updated = [...products];
    updated[index][field] = Number(value) || 0;
    setProducts(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧁 Sum Products</Text>

      <ScrollView style={styles.list}>
        {products.map((p, i) => (
          <View key={i} style={styles.product}>
            <Text style={styles.name}>{p.name}</Text>

            <View style={styles.row}>
              <Text>Qty:</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={String(p.qty)}
                onChangeText={(text) => updateProduct(i, 'qty', text)}
              />
            </View>

            <View style={styles.row}>
              <Text>Price:</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={String(p.price)}
                onChangeText={(text) => updateProduct(i, 'price', text)}
              />
            </View>

            <Text style={styles.subtotal}>
              Subtotal: ${p.qty * p.price}
            </Text>
          </View>
        ))}
      </ScrollView>

      <Text style={styles.total}>Total: ${total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  list: { flex: 1 },
  product: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 5,
    marginLeft: 5,
    padding: 5,
    width: 60,
    textAlign: 'center',
  },
  subtotal: { marginTop: 5, fontWeight: '500' },
  total: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginTop: 10 },
});
