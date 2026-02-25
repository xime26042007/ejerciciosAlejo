import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

const App = () => {
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    console.log(` Escribiste: "${mensaje}"`);
  }, [mensaje]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Escribe algo bonito..."
        value={mensaje}
        onChangeText={setMensaje}
      />
      <Text>Tu mensaje: {mensaje}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  input: { 
    width: '100%', 
    height: 40, 
    borderWidth: 1, 
    borderColor: '#ccc', 
    marginBottom: 20, 
    paddingHorizontal: 10,
    borderRadius: 5
  }
});

export default App;