import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import InputNota from './components/InputNota';
import Botao from './components/Botao';
import Resultado from './components/Resultado';
import { calcularMedia } from './acoes/media';

export default function App() {
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [nota3, setNota3] = useState('');
  const [media, setMedia] = useState(null);
  const [status, setStatus] = useState('');

  const handleCalcular = () => {
    const n1 = parseFloat(nota1);
    const n2 = parseFloat(nota2);
    const n3 = parseFloat(nota3);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      alert('Por favor, insira notas válidas.');
      return;
    }

    const { media: calculatedMedia, status: calculatedStatus } = calcularMedia(n1, n2, n3);
    setMedia(calculatedMedia);
    setStatus(calculatedStatus);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de Média</Text>
      <InputNota
        placeholder="Digite a primeira nota"
        onChangeText={setNota1}
        value={nota1}
      />
      <InputNota
        placeholder="Digite a segunda nota"
        onChangeText={setNota2}
        value={nota2}
      />
      <InputNota
        placeholder="Digite a terceira nota"
        onChangeText={setNota3}
        value={nota3}
      />
      <Botao title="Calcular Média" onPress={handleCalcular} />
      <Resultado media={media} status={status} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F0F2F5', // Cor de fundo secundária
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333333',
  },
});
