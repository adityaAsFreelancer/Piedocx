import { useEffect, useState, useRef } from 'react';
import {
  AppState,
  ToastAndroid,
  Platform,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import * as ScreenCapture from 'expo-screen-capture';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function TestScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const {
    test,
    questions,
    jumpToIndex,
    existingAnswers,
    remainingTimeFromReview,
  } = route.params || {};

  const [currentIndex, setCurrentIndex] = useState(jumpToIndex || 0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState(
    existingAnswers || Array(questions?.length).fill(null)
  );
  const [remainingTime, setRemainingTime] = useState(
    remainingTimeFromReview !== undefined
      ? remainingTimeFromReview
      : test?.time * 60
  );

  const appState = useRef(AppState.currentState);
  const intervalRef = useRef(null);
  const submittedRef = useRef(false);

  // Prevent screen capture
  useEffect(() => {
    ScreenCapture.preventScreenCaptureAsync();
    return () => {
      ScreenCapture.allowScreenCaptureAsync();
    };
  }, []);

  // Auto-submit on backgrounding the app
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (
        appState.current === 'active' &&
        nextAppState.match(/inactive|background/)
      ) {
        if (Platform.OS === 'android') {
          ToastAndroid.show(
            '❗You left the test screen. Auto-submitting...',
            ToastAndroid.LONG
          );
        } else {
          Alert.alert('❗Auto-submit', 'You left the test screen.');
        }
        submitTest();
      }
      appState.current = nextAppState;
    });
    return () => subscription.remove();
  }, []);

  // Timer logic
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  // Load selected option from saved answers
  useEffect(() => {
    const selected = answers[currentIndex]?.selectedOption || null;
    setSelectedOption(selected);
  }, [currentIndex]);

  const formatTime = () => {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleOptionSelect = (optionId) => {
    setSelectedOption(optionId);
  };

  const handleNext = () => {
    const currentQuestion = questions[currentIndex];
    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = {
      questionId: currentQuestion.id,
      selectedOption,
    };
    setAnswers(updatedAnswers);
    setSelectedOption(null);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigation.navigate('ReviewScreen', {
        test,
        questions,
        answers: updatedAnswers,
        totalQuestions: questions.length,
        duration: test?.time,
      });
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const submitTest = () => {
    if (submittedRef.current) return; // prevent double submission
    submittedRef.current = true;

    const finalAnswers = [...answers];
    const currentQuestion = questions[currentIndex];

    // Save current answer if any
    if (selectedOption !== null) {
      finalAnswers[currentIndex] = {
        questionId: currentQuestion.id,
        selectedOption,
      };
    }

    navigation.replace('Result', {
      answers: finalAnswers,
      totalQuestions: questions.length,
      testName: test.title,
      score: calculateScore(finalAnswers),
    });
  };

  const current = questions[currentIndex];
  if (!current) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>⏱ {formatTime()}</Text>
      <Text style={styles.qNo}>
        Question {currentIndex + 1} of {questions.length}
      </Text>
      <Text style={styles.question}>{current.question}</Text>

      {current?.options?.map((opt) => (
        <TouchableOpacity
          key={opt.id}
          style={[
            styles.option,
            selectedOption === opt.id && styles.selectedOption,
          ]}
          onPress={() => handleOptionSelect(opt.id)}
        >
          <View style={styles.radioCircle}>
            {selectedOption === opt.id && <View style={styles.radioInner} />}
          </View>
          <Text style={styles.optionText}>{opt.text}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.btnContainer}>
        {currentIndex > 0 && (
          <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>
            {currentIndex === questions.length - 1 ? 'Review' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Score Calculation Helper
const calculateScore = (answers) => {
  let score = 0;
  for (let i = 0; i < answers.length; i++) {
    const ans = answers[i];
    const correct = ans?.questionId &&
      test.questions.find(q => q.id === ans.questionId)?.options?.find(opt => opt.isCorrect);
    if (correct && correct.id === ans.selectedOption) {
      score += 1;
    }
  }
  return score;
};
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9fafd' },
  timer: {
    fontSize: 18,
    color: '#ff3333',
    textAlign: 'right',
    fontWeight: 'bold',
  },
  qNo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
    marginTop: 10,
  },
  question: {
    fontSize: 20,
    marginVertical: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  selectedOption: {
    borderColor: '#0066cc',
    backgroundColor: '#e6f2ff',
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#0066cc',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#0066cc',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  nextBtn: {
    backgroundColor: '#0066cc',
    padding: 14,
    borderRadius: 10,
    width: '45%',
    alignItems: 'center',
  },
  nextText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backBtn: {
    backgroundColor: '#bbb',
    padding: 14,
    borderRadius: 10,
    width: '45%',
    alignItems: 'center',
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
