import  { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  StatusBar,
  SafeAreaView,
  Dimensions,
  Alert,
  BackHandler
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { BASE_URL } from '../utils/Services';
import Icon from 'react-native-vector-icons/Ionicons';

const TestListScreen = () => {
  const navigation = useNavigation();
  const auth = useSelector((state) => state?.authStore?.auth);
  const userEmail = auth?.data?.email;
  const [submittedTests, setSubmittedTests] = useState([]);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
  const isSmallScreen = screenHeight < 700;
  const isTablet = screenWidth > 768;

  const fetchSubmitted = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/submissions?email=${userEmail}`);
      if (res?.data?.success === true) {
        console.warn('⚠️ Submissions fetch failed:', res?.data?.message);
        return;
      }
      const submissions = res?.data?.data?.data || [];
      const submittedTestIds = submissions.map((submission) => submission.testId);
      setSubmittedTests(submittedTestIds);
    } catch (err) {
      console.error('❌ Error fetching submissions:', err);
    }
  };

  const fetchTests = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/all`);
      const allTests = res?.data?.data || res?.data;

      const testsWithCounts = await Promise.all(
        allTests.map(async (test) => {
          try {
            const qRes = await axios.get(`${BASE_URL}/api/questions/${test.id}`);
            const questions = qRes?.data?.questions || [];
            return { ...test, questionCount: questions.length };
          } catch {
            return { ...test, questionCount: 0 };
          }
        })
      );

      setTests(testsWithCounts);
    } catch (err) {
      console.error('❌ Error fetching tests:', err);
      setTests([]);
    }
  };

  // 🔁 Updated back handler using reset
  const handleBackPress = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
    return true;
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      await fetchSubmitted();
      await fetchTests();
      setLoading(false);
    };
    loadAll();
  }, []);

  const handleStart = async (test) => {
    try {
      const res = await axios.get(`${BASE_URL}/api/questions/${test.id}`);
      const questions = res?.data?.questions;
      if (!questions || questions.length === 0) {
        Alert.alert('No Questions', 'No questions available for this test.');
        return;
      }
      navigation.navigate('TestScreen', {
        test,
        questions,
      });
    } catch (error) {
      console.error('❌ Error fetching questions:', error);
      Alert.alert('Error', 'Failed to load questions. Please try again later.');
    }
  };

  const renderItem = ({ item }) => {
    const alreadySubmitted = submittedTests.includes(item.id);
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Icon name="document-text-outline" size={24} color="#0066cc" />
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{item.title}</Text>
            {alreadySubmitted && (
              <View style={styles.completedBadge}>
                <Icon name="checkmark-circle" size={16} color="#10b981" />
                <Text style={styles.completedText}>Completed</Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Icon name="help-circle-outline" size={16} color="#6b7280" />
            <Text style={styles.info}>{item.questionCount} Questions</Text>
          </View>
          <View style={styles.infoRow}>
            <Icon name="time-outline" size={16} color="#6b7280" />
            <Text style={styles.info}>{item.time} minutes</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, alreadySubmitted ? styles.disabledButton : styles.activeButton]}
          onPress={() => !alreadySubmitted && handleStart(item)}
          disabled={alreadySubmitted}
          activeOpacity={0.8}
        >
          <Icon
            name={alreadySubmitted ? 'checkmark-circle' : 'play-circle'}
            size={18}
            color="#fff"
            style={styles.buttonIcon}
          />
          <Text style={styles.buttonText}>
            {alreadySubmitted ? 'Already Submitted' : 'Start Test'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderHeader = () => (
    <View
      style={[
        styles.header,
        {
          paddingTop: isSmallScreen ? 12 : 20,
          paddingBottom: isSmallScreen ? 16 : 24,
          height: isSmallScreen ? 80 : isTablet ? 100 : 90,
        },
      ]}
    >
      <TouchableOpacity
        style={[
          styles.backButton,
          {
            width: isTablet ? 48 : 44,
            height: isTablet ? 48 : 44,
            borderRadius: isTablet ? 24 : 22,
          },
        ]}
        onPress={handleBackPress}
        activeOpacity={0.7}
      >
        <Icon name="arrow-back" size={isTablet ? 28 : 24} color="#fff" />
      </TouchableOpacity>
      <Text
        style={[
          styles.headerTitle,
          {
            fontSize: isTablet ? 24 : isSmallScreen ? 18 : 20,
            marginTop: isSmallScreen ? 2 : 4,
          },
        ]}
      >
        Available Tests
      </Text>
      <View
        style={[
          styles.headerRight,
          {
            width: isTablet ? 48 : 44,
            marginTop: isSmallScreen ? 2 : 4,
          },
        ]}
      >
        <Text
          style={[
            styles.testCount,
            {
              fontSize: isTablet ? 14 : isSmallScreen ? 11 : 12,
            },
          ]}
        >
          {tests.length} Tests
        </Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0066cc" />
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
          <Text style={styles.loadingText}>Loading Tests...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!tests || tests.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0066cc" />
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <Icon name="document-outline" size={64} color="#d1d5db" />
          <Text style={styles.emptyText}>No tests available</Text>
          <Text style={styles.emptySubText}>Check back later for new tests</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0066cc" />
      {renderHeader()}
      <FlatList
        data={tests}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0066cc',
    paddingHorizontal: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: 80,
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontWeight: '700',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  headerRight: { alignItems: 'center' },
  testCount: { color: '#e0f2fe', fontWeight: '600' },
  listContainer: { padding: 20, paddingBottom: 40 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  titleContainer: { flex: 1 },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  completedText: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
    marginLeft: 4,
  },
  infoContainer: { marginBottom: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  info: { fontSize: 14, color: '#6b7280', marginLeft: 8, fontWeight: '500' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  activeButton: { backgroundColor: '#0066cc' },
  disabledButton: { backgroundColor: '#9ca3af' },
  buttonIcon: { marginRight: 8 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  loadingText: { marginTop: 16, color: '#6b7280', fontSize: 16, fontWeight: '500' },
  emptyText: { fontSize: 20, fontWeight: '600', color: '#374151', marginTop: 16, marginBottom: 8 },
  emptySubText: { fontSize: 14, color: '#9ca3af', textAlign: 'center' },
});

export default TestListScreen;
