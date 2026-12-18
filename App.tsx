
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.tag}>MI PERFIL</Text>
        <Text style={styles.name}>Ana Pérez</Text>
        <Text style={styles.data}>Curso: Segundo BGU</Text>
        <Text style={styles.data}>
          Especialidad: Desarrollo de Software
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#FCE4EC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%', maxWidth: 340,
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F48FB1',
    elevation: 4,
  },
  tag: {
    color: '#C2185B', fontSize: 13,
    fontWeight: 'bold', letterSpacing: 2,
    marginBottom: 12,
  },
  name: {
    color: '#880E4F', fontSize: 24,
    fontWeight: 'bold', marginBottom: 16,
  },
  data: {
    color: '#6D4C5A', fontSize: 16,
    marginBottom: 9,
  },
});
