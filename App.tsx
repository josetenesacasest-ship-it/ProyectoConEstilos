
import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.logo}>EDUAPP</Text>
        <Text style={styles.subtitle}>Aprende, organiza y avanza</Text>
      </View>
      <View style={styles.menu}>
        <Text style={styles.menuTitle}>Menú principal</Text>
        <View style={styles.buttonBox}>
          <Button title="Mis cursos" color="#FFFFFF"
            onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
        </View>
        <View style={styles.buttonBox}>
          <Button title="Tareas" color="#FFFFFF"
            onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
        </View>
        <View style={styles.buttonBox}>
          <Button title="Perfil" color="#FFFFFF"
            onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#FFF0F5',
    padding: 20, justifyContent: 'center',
  },
  header: {
    backgroundColor: '#880E4F', padding: 22,
    borderRadius: 16, marginBottom: 20,
  },
  logo: {
    color: '#FFFFFF', fontSize: 28,
    fontWeight: 'bold', textAlign: 'center',
  },
  subtitle: {
    color: '#FCE4EC', textAlign: 'center', marginTop: 6,
  },
  menu: {
    backgroundColor: '#FFFFFF', padding: 20,
    borderRadius: 16, elevation: 3,
  },
  menuTitle: {
    color: '#AD1457', fontSize: 20,
    fontWeight: 'bold', marginBottom: 15,
  },
  buttonBox: {
    backgroundColor: '#D81B60', borderRadius: 9,
    marginVertical: 6, overflow: 'hidden',
  },
});
