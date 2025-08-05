import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  SafeAreaView,
  StatusBar,
  Dimensions
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { submitTestToServer } from '../utils/api';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ReviewScreen() {
  const navigation = useNavigation();
  const { test, answers, remainingTime = 0 ,questions } = useRoute().params;
  const user = useSelector((state) => state?.authStore?.auth?.data);
  const userEmail=user?.email;
  const mobile=user?.mobile;
  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
  const isSmallScreen = screenHeight < 700;
  const isTablet = screenWidth > 768;

  const isAnswered = (index) =>
    Array.isArray(answers) &&
    answers[index] &&
    typeof answers[index].selectedOption !== 'undefined' &&
    answers[index].selectedOption !== null;

  const answeredCount = questions.filter((_, index) => isAnswered(index)).length;
  const totalQuestions = questions.length;
  const completionPercentage = (answeredCount / totalQuestions) * 100;

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleSubmit = async () => {
    if (answeredCount < totalQuestions) {
      Alert.alert(
        '⚠️ Incomplete Test',
        `You have ${totalQuestions - answeredCount} unanswered questions. Do you want to submit anyway?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Submit', onPress: submitTest, style: 'destructive' }
        ]
      );
    } else {
      submitTest();
    }
  };

  const submitTest = async () => {
    try {
      const result = await submitTestToServer(test.id, userEmail, answers,mobile);
      if (result?.code === 201) {
        Alert.alert('✅ Test Submitted', 'Your test was submitted successfully.');
        navigation.replace('Result', {
          answers,
          score: result?.data?.score,
          totalQuestions,
          testName: test?.title || 'Test',
        });
      } else {
        Alert.alert('❌ Submission Failed', result?.message || 'Unknown error');
        navigation.replace('TestListScreen');
      }
    } catch (err) {
      console.warn("❌ Error submitting test:", err?.response?.data || err.message || err);
      Alert.alert('❌ Submission Failed', 'Please try again.');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderHeader = () => (
    <View style={[styles.header, {
      paddingTop: isSmallScreen ? 12 : 20,
      paddingBottom: isSmallScreen ? 16 : 24,
      height: isSmallScreen ? 80 : isTablet ? 100 : 90
    }]}>
      <TouchableOpacity
        style={[styles.backButton, {
          width: isTablet ? 48 : 44,
          height: isTablet ? 48 : 44,
          borderRadius: isTablet ? 24 : 22,
        }]}
        onPress={handleBackPress}
        activeOpacity={0.7}
      >
        <Icon name="arrow-back" size={isTablet ? 28 : 24} color="#fff" />
      </TouchableOpacity>
      <Text style={[styles.headerTitle, {
        fontSize: isTablet ? 24 : isSmallScreen ? 18 : 20,
        marginTop: isSmallScreen ? 2 : 4,
      }]}>Review Answers</Text>
      <View style={[styles.headerRight, {
        width: isTablet ? 48 : 44,
        marginTop: isSmallScreen ? 2 : 4,
      }]}>
        <Text style={[styles.timeText, {
          fontSize: isTablet ? 14 : isSmallScreen ? 11 : 12,
        }]}>{formatTime(remainingTime)}</Text>
      </View>
    </View>
  );

  const renderProgressCard = () => (
    <View style={[styles.progressCard, {
      marginHorizontal: isTablet ? 24 : 20,
      padding: isTablet ? 24 : 20,
    }]}>
      <View style={styles.progressHeader}>
        <View style={styles.progressInfo}>
          <Text style={[styles.progressTitle, {
            fontSize: isTablet ? 20 : isSmallScreen ? 16 : 18,
          }]}>Progress Overview</Text>
          <Text style={[styles.progressSubtitle, {
            fontSize: isTablet ? 16 : isSmallScreen ? 13 : 14,
          }]}>{answeredCount} of {totalQuestions} questions answered</Text>
        </View>
        <View style={[styles.progressCircle, {
          width: isTablet ? 70 : 60,
          height: isTablet ? 70 : 60,
          borderRadius: isTablet ? 35 : 30,
        }]}>
          <Text style={[styles.progressPercentage, {
            fontSize: isTablet ? 18 : isSmallScreen ? 14 : 16,
          }]}>{Math.round(completionPercentage)}%</Text>
        </View>
      </View>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${completionPercentage}%` }]} />
      </View>
      <View style={styles.statusRow}>
        <View style={styles.statusItem}>
          <Icon name="checkmark-circle" size={20} color="#10b981" />
          <Text style={[styles.statusText, {
            fontSize: isTablet ? 16 : isSmallScreen ? 13 : 14,
          }]}>{answeredCount} Answered</Text>
        </View>
        <View style={styles.statusItem}>
          <Icon name="help-circle" size={20} color="#f59e0b" />
          <Text style={[styles.statusText, {
            fontSize: isTablet ? 16 : isSmallScreen ? 13 : 14,
          }]}>{totalQuestions - answeredCount} Remaining</Text>
        </View>
      </View>
    </View>
  );

  if (questions.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        {renderHeader()}
        <View style={{ padding: 20 }}>
          <Text style={{ textAlign: 'center', color: '#6b7280' }}>No questions available in this test.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0066cc" />
      {renderHeader()}
      {renderProgressCard()}

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={[styles.scrollContent, {
          paddingHorizontal: isTablet ? 24 : 20,
          paddingBottom: isTablet ? 120 : 100,
        }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionTitle, {
          fontSize: isTablet ? 20 : isSmallScreen ? 16 : 18,
          marginBottom: isTablet ? 20 : 16,
        }]}>Questions</Text>

        {questions.map((q, index) => (
          <TouchableOpacity
            key={q.id}
            style={[
              styles.questionBox,
              isAnswered(index) ? styles.answered : styles.unanswered,
              {
                padding: isTablet ? 20 : isSmallScreen ? 16 : 18,
                marginBottom: isTablet ? 16 : 12,
              }
            ]}
            activeOpacity={1} // disables press effect and interaction
          >
            <View style={styles.questionHeader}>
              <View style={styles.questionNumber}>
                <Text style={[styles.questionNumberText, {
                  fontSize: isTablet ? 16 : isSmallScreen ? 13 : 14,
                }]}>{index + 1}</Text>
              </View>
              <View style={styles.questionContent}>
                <Text style={[styles.questionText, {
                  fontSize: isTablet ? 18 : isSmallScreen ? 15 : 16,
                }]} numberOfLines={2}>
                  {q.question}
                </Text>
              </View>
              <View style={[
                styles.statusBadge,
                isAnswered(index) ? styles.answeredBadge : styles.unansweredBadge
              ]}>
                <Icon
                  name={isAnswered(index) ? "checkmark-circle" : "help-circle"}
                  size={16}
                  color={isAnswered(index) ? "#10b981" : "#f59e0b"}
                />
              </View>
            </View>

            <View style={styles.questionFooter}>
              <Text style={[styles.statusText, {
                fontSize: isTablet ? 15 : isSmallScreen ? 12 : 13,
                color: isAnswered(index) ? '#10b981' : '#f59e0b',
              }]}>
                {isAnswered(index) ? 'Answered' : 'Not Answered'}
              </Text>
              <Icon name="chevron-forward" size={16} color="#9ca3af" />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={[styles.submitContainer, {
        paddingHorizontal: isTablet ? 24 : 20,
        paddingBottom: isTablet ? 24 : 20,
      }]}>
        <TouchableOpacity
          style={[styles.submitBtn, {
            paddingVertical: isTablet ? 18 : isSmallScreen ? 14 : 16,
          }]}
          onPress={handleSubmit}
          activeOpacity={0.9}
        >
          <Icon name="paper-plane" size={20} color="#fff" style={styles.submitIcon} />
          <Text style={[styles.submitText, {
            fontSize: isTablet ? 18 : isSmallScreen ? 15 : 16,
          }]}>Submit Test</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#0066cc', paddingHorizontal: 16, elevation: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 4, minHeight: 80,
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)', justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: {
    fontWeight: '700', color: '#fff', flex: 1, textAlign: 'center', marginHorizontal: 16,
  },
  headerRight: { alignItems: 'center' },
  timeText: { color: '#e0f2fe', fontWeight: '600' },
  progressCard: {
    backgroundColor: '#fff', borderRadius: 16, marginTop: 16, marginBottom: 20,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  progressInfo: { flex: 1 },
  progressTitle: { fontWeight: '700', color: '#1f2937', marginBottom: 4 },
  progressSubtitle: { color: '#6b7280' },
  progressCircle: {
    backgroundColor: '#eff6ff', justifyContent: 'center', alignItems: 'center',
    borderWidth: 3, borderColor: '#0066cc',
  },
  progressPercentage: { fontWeight: '700', color: '#0066cc' },
  progressBarContainer: {
    height: 8, backgroundColor: '#e5e7eb', borderRadius: 4, marginBottom: 16,
  },
  progressBar: { height: '100%', backgroundColor: '#0066cc', borderRadius: 4 },
  statusRow: { flexDirection: 'row', justifyContent: 'space-around' },
  statusItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusText: { fontWeight: '600', color: '#374151' },
  scrollContainer: { flex: 1 },
  scrollContent: { paddingTop: 0 },
  sectionTitle: { fontWeight: '700', color: '#1f2937', marginTop: 8 },
  questionBox: {
    backgroundColor: '#fff', borderRadius: 12, borderWidth: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 3,
  },
  answered: { borderColor: '#10b981', backgroundColor: '#f0fdf4' },
  unanswered: { borderColor: '#f59e0b', backgroundColor: '#fffbeb' },
  questionHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  questionNumber: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: '#e5e7eb',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  questionNumberText: { fontWeight: '700', color: '#374151' },
  questionContent: { flex: 1, marginRight: 12 },
  questionText: { fontWeight: '600', color: '#1f2937', lineHeight: 22 },
  statusBadge: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  answeredBadge: { backgroundColor: '#ecfdf5' },
  unansweredBadge: { backgroundColor: '#fef3c7' },
  questionFooter: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f3f4f6',
  },
  submitContainer: {
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb', paddingTop: 16,
  },
  submitBtn: {
    backgroundColor: '#0066cc', borderRadius: 12, alignItems: 'center',
    justifyContent: 'center', flexDirection: 'row', elevation: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 4,
  },
  submitIcon: { marginRight: 8 },
  submitText: { color: '#fff', fontWeight: '700' },
});
