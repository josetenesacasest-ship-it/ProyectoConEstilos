
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Pon a prueba el botón!</Text>
      <Text style={styles.description}>
        Presiona para recibir un mensaje.
      </Text>
      <View style={styles.buttonBox}>
        <Button
          title="SALUDAR"
          color="#FFFFFF"
          onPress={() =>
            Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#E0F7FA',
    justifyContent: 'center', alignItems: 'center',
    padding: 22,
  },
  title: {
    fontSize: 24, fontWeight: 'bold',
    color: '#006064', textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16, color: '#455A64',
    textAlign: 'center', marginBottom: 22,
  },
  buttonBox: {
    width: 220,
    backgroundColor: '#00838F',
    borderRadius: 10,
    padding: 3, overflow: 'hidden',
  },
});
