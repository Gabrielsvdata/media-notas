import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: '#007BFF', // Cor primária
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '80%',
  },
  button: {
    backgroundColor: '#007BFF', // Cor primária
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    width: '80%',
    marginBottom: 10,
  },
  buttonText: {
    color: '#FFFFFF', // Cor secundária
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultadoContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  resultadoText: {
    fontSize: 18,
  },
  aprovado: {
    color: 'green',
  },
  reprovado: {
    color: 'red',
  },
});

export default styles;
