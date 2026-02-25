//Uso de Cleanup

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const Reloj = () => {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    console.log("Reloj encendido");
    
    const intervalo = setInterval(() => {
      setSegundos(s => s + 1);
    }, 1000);


    return () => {
      console.log("Reloj apagado");
      clearInterval(intervalo);
    };
  }, []);

  return <Text style={styles.reloj}>Tiempo: {segundos}s</Text>;
};

const App = () => {
  const [mostrar, setMostrar] = useState(true);

  return (
    <View style={styles.container}>
      <Button 
        title={mostrar ? "Ocultar reloj" : "Mostrar reloj"}
        onPress={() => setMostrar(!mostrar)}
      />
      {mostrar && <Reloj />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  reloj: { fontSize: 30, marginTop: 20 }
});

export default App;