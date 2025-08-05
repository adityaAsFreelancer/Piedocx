import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as Animatable from 'react-native-animatable';

const { width } = Dimensions.get('window');

const allCourses = {
  All: [
    {
      id: 1,
      title: 'HTML & CSS Mastery',
      subtitle: 'Learn structure & styling',
      image: require('../assets/thumbnails/lec1.jpg'),
    },
    {
      id: 2,
      title: 'JavaScript Essentials',
      subtitle: 'Understand core JS concepts',
      image: require('../assets/thumbnails/lec3.png'),
    },
    {
      id: 3,
      title: 'React Native Bootcamp',
      subtitle: 'Build mobile apps',
      image: require('../assets/thumbnails/lec6.png'),
    },
  ],
  HTML: [
    {
      id: 1,
      title: 'HTML & CSS Mastery',
      subtitle: 'Learn structure & styling',
      image: require('../assets/thumbnails/lec1.jpg'),
    },
  ],
  JavaScript: [
    {
      id: 2,
      title: 'JavaScript Essentials',
      subtitle: 'Understand core JS concepts',
      image: require('../assets/thumbnails/lec3.png'),
    },
  ],
  'React Native': [
    {
      id: 3,
      title: 'React Native Bootcamp',
      subtitle: 'Build mobile apps',
      image: require('../assets/thumbnails/lec6.png'),
    },
  ],
};

const categories = ['All', 'HTML', 'JavaScript', 'React Native'];

export default function CourseScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = allCourses[selectedCategory].filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0066cc" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Courses</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Bar */}
      <Animatable.View animation="fadeInDown" duration={600} style={styles.searchBox}>
        <Icon name="search" size={20} color="#777" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search courses..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </Animatable.View>

      {/* Horizontal Category Buttons */}
      <Animatable.View animation="fadeInRight" duration={700}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.radioButton,
                selectedCategory === cat && styles.selectedRadio,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.radioText,
                  selectedCategory === cat && styles.selectedRadioText,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animatable.View>

      {/* Course List */}
      <ScrollView contentContainerStyle={styles.scroll}>
        {filteredCourses.map((course, index) => (
          <Animatable.View
            key={course.id}
            animation="fadeInUp"
            delay={index * 100}
          >
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('CourseDetails', { id: course.id })}
            >
              <Image source={course.image} style={styles.thumbnail} />
              <View style={styles.textContainer}>
                <Text style={styles.title}>{course.title}</Text>
                <Text style={styles.subtitle}>{course.subtitle}</Text>
              </View>
              <Icon name="arrow-forward-circle" size={24} color="#0066cc" />
            </TouchableOpacity>
          </Animatable.View>
        ))}

        {filteredCourses.length === 0 && (
          <Animatable.Text
            animation="fadeIn"
            style={styles.noResultText}
          >
            No courses found.
          </Animatable.Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fbff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0066cc',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    elevation: 4,
  },
  headerTitle: {
    fontSize: width * 0.05,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  categoryScroll: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 130,
    height: 50,
    backgroundColor: '#e6e6e6',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    marginRight: 12,
    elevation: 2,
  },
  selectedRadio: {
    backgroundColor: '#0066cc',
  },
  radioText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  selectedRadioText: {
    color: '#fff',
  },
  scroll: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    padding: 10,
    elevation: 2,
  },
  thumbnail: {
    width: width * 0.18,
    height: width * 0.18,
    borderRadius: 8,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: width * 0.045,
    fontWeight: '600',
    color: '#333',
  },
  subtitle: {
    fontSize: width * 0.032,
    color: '#777',
    marginTop: 4,
  },
  noResultText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#666',
  },
});
