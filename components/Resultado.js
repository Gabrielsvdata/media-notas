import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';

const Resultado = ({ media, status }) => {
  if (media === null) {
    return null;
  }

  return (
    <View style={styles.resultadoContainer}>
      <Text style={styles.resultadoText}>Média: {media.toFixed(2)}</Text>
      <Text style={[styles.resultadoText, status === 'Aprovado' ? styles.aprovado : styles.reprovado]}>
        Status: {status}
      </Text>
    </View>
  );
};

export default Resultado;
