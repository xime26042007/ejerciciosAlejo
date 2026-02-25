//Simulación de Carga

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const App = () => {
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    console.log("Iniciando carga...");
    
    const temporizador = setTimeout(() => {
      setCargando(false);
      console.log("Carga terminada");
    }, 3000);

   
    return () => clearTimeout(temporizador);
  }, []); 

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        {cargando ? " Esperando datos..." : " Datos listos!"}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  texto: { fontSize: 20 }
});

export default App;

//
//
//