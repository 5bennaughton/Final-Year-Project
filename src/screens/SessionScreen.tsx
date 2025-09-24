import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import NavigationBar from '../components/NavigationBar';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Session</Text>
      </View>
      <NavigationBar />
    </SafeAreaView>
  );
}
