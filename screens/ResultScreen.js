import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, BackHandler } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ResultScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const {
    score,
    answers = [],
    totalQuestions = 0,
    testName = 'Test'
  } = route.params || {};

  let correct = score;
  let unanswered = 0;

  (answers || []).forEach((ans) => {
    if (ans?.selectedOption == null) {
      unanswered++;
    }
  });

  const incorrect = totalQuestions - (correct + unanswered);
  const percentage = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;

  useEffect(() => {
    const onBackPress = () => true; // prevent back navigation
    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => backHandler.remove();
  }, []);

  // You can place your API call here if needed to save result to DB
  // Example:
  // useEffect(() => {
  //   axios.post('/api/result/submit', { score, answers, totalQuestions, correct, incorrect, unanswered });
  // }, []);

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={styles.container}
    >
      <View style={styles.successContainer}>
        <Text style={styles.successText}>🎉 Test Submitted Successfully!</Text>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => navigation.reset({
            index: 0,
            routes: [{ name: 'TestListScreen' }],
          })}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#4F46E5', '#7C3AED']}
            style={styles.buttonGradient}
          >
            <Text style={styles.primaryButtonText}>Back to Tests</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 32,
    textAlign: 'center',
  },
  button: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  primaryButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
