import React from 'react';
import { TextInput } from 'react-native';
import styles from './styles';

const InputNota = ({ placeholder, onChangeText, value }) => {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      onChangeText={onChangeText}
      value={value}
      keyboardType="numeric"
    />
  );
};

export default InputNota;
