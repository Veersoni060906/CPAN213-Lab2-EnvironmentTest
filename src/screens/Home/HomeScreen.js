import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import Header from '../../components/common/Header';

function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Header title="Welcome to CPAN 213" />
      <View style={styles.content}>
        <Text style={styles.greeting}>Hello, I'm Veer Soni!</Text>
        <Text style={styles.info}>Student ID: N01720985</Text>
        <Text style={styles.info}>Program: CPAN213</Text>
        <View style={styles.goals}>
          <Text style={styles.sectionTitle}>My Course Goals:</Text>
          <Text style={styles.goal}>• Learn React Native fundamentals</Text>
          <Text style={styles.goal}>• Build cross-platform mobile apps</Text>
          <Text style={styles.goal}>• Master state management with Redux</Text>
          <Text style={styles.goal}>• Deploy apps to app stores</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0' },
  content: { padding: 20 },
  greeting: { fontSize: 20, marginBottom: 10 },
  info: { fontSize: 16 },
  goals: { marginTop: 20 },
  sectionTitle: { fontWeight: 'bold', fontSize: 18 },
  goal: { fontSize: 16, marginTop: 5 },
});

export default HomeScreen;
