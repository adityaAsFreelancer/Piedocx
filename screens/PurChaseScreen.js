import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as Animatable from 'react-native-animatable';

const purchasedCourses = [
  {
    id: 1,
    title: 'Full Stack Development',
    subtitle: 'HTML, CSS, JS, React, Node',
    image: require('../assets/thumbnails/lec1.jpg'),
  },
  {
    id: 2,
    title: 'Python Django',
    subtitle: 'Web apps using Python',
    image: require('../assets/thumbnails/lec5.png'),
  },
  {
    id: 3,
    title: 'React Native Bootcamp',
    subtitle: 'Cross-platform mobile apps',
    image: require('../assets/thumbnails/lec6.png'),
  },
];

export default function PurchaseScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#0066cc" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Purchased Courses</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Total Purchased Count */}
        <Text style={styles.countText}>
          🎓 Total Courses Purchased: {purchasedCourses.length}
        </Text>

        {/* If no purchases */}
        {purchasedCourses.length === 0 ? (
          <Text style={styles.emptyText}>No courses purchased yet.</Text>
        ) : (
          purchasedCourses.map((course, index) => (
            <Animatable.View
              key={course.id}
              animation="fadeInUp"
              delay={index * 150}
              style={styles.courseCard}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  // You can navigate to CourseDetail screen
                  // navigation.navigate('CourseDetail', { course });
                }}
              >
                <View style={styles.row}>
                  <Image source={course.image} style={styles.courseImage} />
                  <View style={styles.textBox}>
                    <Text style={styles.courseTitle}>{course.title}</Text>
                    <Text style={styles.courseSubtitle}>{course.subtitle}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </Animatable.View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef5ff',
  },
  header: {
    backgroundColor: '#0066cc',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    elevation: 4,
    shadowColor: 'black',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  scroll: {
    padding: 16,
  },
  countText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    color: '#333',
  },
  courseCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
    elevation: 3,
    shadowColor: 'skyblue',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  textBox: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  courseSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#888',
    marginTop: 40,
  },
});
