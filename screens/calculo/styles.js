import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F0F2F5',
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
  inputGroup: {
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
  },
  operationButtonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    width: '80%',
    marginBottom: 20,
  },
  operationButton: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
    margin: 5,
    minWidth: 80,
    alignItems: 'center',
  },
  operationButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  resultText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#007BFF',
  },
});

export default styles;
