import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { fetchDddInfo } from './src/services/api';
import { DddResponse } from './src/types/ddd';

export default function App() {
  const [ddd, setDdd] = useState('');
  const [searchDDD, setSearchDDD] = useState('');
  const [data, setData] = useState<DddResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!searchDDD) return;

      setLoading(true);
      setError(null);

      try {
        const response = await fetchDddInfo(searchDDD);
        setData(response);
      } catch (e) {
        setError('DDD não encontrado.');
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchDDD]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeContainer}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Busca Inteligente de DDD</Text>

          <TextInput
            placeholder="Digite o DDD"
            keyboardType="numeric"
            maxLength={2}
            value={ddd}
            onChangeText={setDdd}
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              if (!/^\d{2}$/.test(ddd)) {
                setError('Informe um DDD válido');
                return;
              }

              setSearchDDD(ddd);
            }}
          >
            <Text style={styles.buttonText}>Consultar</Text>
          </TouchableOpacity>

          {loading && <Text style={styles.loading}>Carregando informações...</Text>}

          {error && <Text style={styles.error}>{error}</Text>}

          {data && (
            <View style={styles.result}>
              <Text style={styles.label}>Estado:</Text>
              <Text style={styles.value}>{data.state}</Text>

              <Text style={styles.label}>Cidades:</Text>

              {data.cities.map((city) => (
                <Text key={city} style={styles.city}>
                  • {city}
                </Text>
              ))}
            </View>
          )}

          <StatusBar style="auto" />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#f2f6ff',
  },

  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#1e3a8a',
  },

  input: {
    borderWidth: 1,
    borderColor: '#93c5fd',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#0f766e',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  loading: {
    marginTop: 20,
    textAlign: 'center',
  },

  error: {
    marginTop: 20,
    color: 'red',
    textAlign: 'center',
  },

  result: {
    marginTop: 30,
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
  },

  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  value: {
    fontSize: 17,
    marginTop: 4,
  },

  city: {
    marginTop: 6,
    fontSize: 16,
  },
});
