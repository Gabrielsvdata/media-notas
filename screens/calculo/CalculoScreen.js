import React, { useState } from 'react';
import { Text, ScrollView, View } from 'react-native';
import InputNota from '../../components/InputNota'; // Reutilizando InputNota
import Botao from '../../components/Botao'; // Reutilizando Botao
import { somar, subtrair, multiplicar, dividir } from '../../acoes/operacoes';
import styles from './styles';

const CalculoScreen = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [num3, setNum3] = useState('');
  const [num4, setNum4] = useState('');
  const [resultado, setResultado] = useState(null);
  const [operacao, setOperacao] = useState('');

  const handleCalcular = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    const n3 = parseFloat(num3);
    const n4 = parseFloat(num4);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4)) {
      alert('Por favor, insira números válidos.');
      return;
    }

    let res;
    switch (operacao) {
      case 'somar':
        res = somar(n1, n2, n3, n4);
        break;
      case 'subtrair':
        res = subtrair(n1, n2, n3, n4);
        break;
      case 'multiplicar':
        res = multiplicar(n1, n2, n3, n4);
        break;
      case 'dividir':
        res = dividir(n1, n2, n3, n4);
        break;
      default:
        alert('Selecione uma operação.');
        return;
    }
    setResultado(res);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Calculadora Avançada</Text>

      <View style={styles.inputGroup}>
        <InputNota
          placeholder="Primeiro número"
          onChangeText={setNum1}
          value={num1}
        />
        <InputNota
          placeholder="Segundo número"
          onChangeText={setNum2}
          value={num2}
        />
        <InputNota
          placeholder="Terceiro número"
          onChangeText={setNum3}
          value={num3}
        />
        <InputNota
          placeholder="Quarto número"
          onChangeText={setNum4}
          value={num4}
        />
      </View>

      <View style={styles.operationButtonContainer}>
        <Botao title="+" onPress={() => setOperacao('somar')} style={styles.operationButton} textStyle={styles.operationButtonText} />
        <Botao title="-" onPress={() => setOperacao('subtrair')} style={styles.operationButton} textStyle={styles.operationButtonText} />
        <Botao title="*" onPress={() => setOperacao('multiplicar')} style={styles.operationButton} textStyle={styles.operationButtonText} />
        <Botao title="/" onPress={() => setOperacao('dividir')} style={styles.operationButton} textStyle={styles.operationButtonText} />
      </View>

      <Botao title="Calcular" onPress={handleCalcular} />

      {resultado !== null && (
        <Text style={styles.resultText}>Resultado: {resultado}</Text>
      )}
    </ScrollView>
  );
};

export default CalculoScreen;
