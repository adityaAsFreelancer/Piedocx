import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import Header from '../components/Header';
import Slider from '../components/Slider';
import HeroSection from '../components/HeroSection';
import Lecture from '../components/Lecture';
import Client from '../components/OurClients';
import Services from '../components/Services';
import CoursePurchaseScreen from '../components/CostedCourse';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar backgroundColor="#272e5f" barStyle="light-content" />
      <Header />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Slider />
          <HeroSection />
          <Lecture />
          <Client />
          <Services />
          <CoursePurchaseScreen />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 12,
    gap: 15, // Space between sections for better visual spacing
  },
});
