import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import {
  doc,
  getDoc,
  getFirestore,
} from '@react-native-firebase/firestore';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getDatabase = async () => {
      try {
        const database = getFirestore();
        const snapshot = await getDoc(
          doc(database, 'FireBaseDB', 'iR65zg8TPb0QCGbHjTRj'),
        );

        if (snapshot.exists()) {
          setData(snapshot.data());
        } else {
          setError('Document does not exist');
        }
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    getDatabase();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : error ? (
        <Text style={styles.error}>Error: {error}</Text>
      ) : (
        <View>
          <Text style={styles.title}>Firebase Data</Text>
          <Text>Full Name: {data?.['Full Name']}</Text>
          <Text>Mobile Number: {data?.['Mobile Number']}</Text>
          <Text>Site Location Name: {data?.['Site Location Name']}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  error: {
    color: 'red',
  },
});

export default App;
