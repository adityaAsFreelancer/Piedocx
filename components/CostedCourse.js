import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const CoursePurchaseScreen = () => {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const courses = [
    {
      id: 1,
      title: 'HTML & CSS Masterclass',
      description: 'Learn HTML and CSS from scratch.',
      price: '₹499',
      image: require('../assets/thumbnails/lec1.jpg'),
    },
    {
      id: 2,
      title: 'JavaScript Essentials',
      description: 'Understand variables, functions, events.',
      price: '₹599',
      image: require('../assets/thumbnails/lec3.png'),
    },
    {
      id: 3,
      title: 'Python Django Bootcamp',
      description: 'Complete Django development.',
      price: '₹799',
      image: require('../assets/thumbnails/lec5.png'),
    },
  ];

  const handleBuy = (courseTitle) => {
    Alert.alert(
      'Success',
      `${courseTitle} course purchased successfully!`,
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('PurchasedCourse'),
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#60a5fa" barStyle="dark-content" />

      {/* Gradient Header */}
      <LinearGradient
        colors={['#dbeafe', '#60a5fa']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Buy Course</Text>
      </LinearGradient>

      {/* Course Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {courses.map((course) => (
          <View style={styles.card} key={course.id}>
            <Image source={course.image} style={styles.cardImage} />

            <Text style={styles.cardTitle}>{course.title}</Text>

            <View style={styles.row}>
              <Text style={styles.cardText}>{course.description}</Text>
              <Text style={styles.price}>{course.price}</Text>
            </View>

            <TouchableOpacity
              style={styles.buyButton}
              onPress={() => handleBuy(course.title)}
            >
              <Text style={styles.buyButtonText}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default CoursePurchaseScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    marginTop:-20,
  },
  header: {
    paddingVertical: 20,
    // paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#003366',
  },
  scrollContent: {
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  card: {
    minWidth: 160,
    height: 260,
    marginRight: 12,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    borderWidth:1,
    borderColor:"#003366"
  },
  cardImage: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 6,
    color: '#222',
  },
  row: {
    flexDirection: 'column',
    marginTop: 4,
    gap: 4,
  },
  cardText: {
    fontSize: 12,
    color: '#666',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f5132',
  },
  buyButton: {
    backgroundColor: '#1e3c72',
    marginTop: 10,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});
