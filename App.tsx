
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Bienvenidos a mi app</Text>

      <Text style={styles.message}>
        Estoy aprendiendo React Native
      </Text>

      <Text>Presiona el botón para recibir un saludo</Text>

      <Button
        title="SALUDAR"
        onPress={() => Alert.alert('BUENAS', 'Bienvenido a mi aplicación')}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF4F4',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#164B60',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 17,
    color: '#355C66',
    textAlign: 'center',
    marginBottom: 20,
  },
});

