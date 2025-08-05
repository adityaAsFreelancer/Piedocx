import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  LinearGradient,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

function Lecture() {
  const navigation = useNavigation();

  const lectureData = [
    {
      id: 1,
      image: require('../assets/thumbnails/lec1.jpg'),
      title: 'HTML',
      description: 'Intro to HTML',
      play: 'playcircleo',
      progress: 85,
      lessons: 4,
      duration: '2h 30m',
      difficulty: 'Beginner',
      color: '#FF6B6B',
      secondaryColor: '#FF8E8E',
      playlist: [
        { id: '1', title: 'Installing VS Code & How Websites Work', videoUrl: 'https://youtu.be/tVzUXW6siu0?si=NEOMketrXvDJxRMQ' },
        { id: '2', title: 'Your First HTML Website ', videoUrl: 'https://youtu.be/kJEsTjH5mVg?si=vuHybLfaigU2GUEd' },
        { id: '3', title: 'Basic Structure of an HTML Website ', videoUrl: 'https://youtu.be/BGeDBfCIqas?si=ESFEh3CtnIn8i9T-' },
        { id: '4', title: 'Heading, Paragraphs and Links', videoUrl: 'https://youtu.be/nXba2-mgn1k?si=joclgP03i0iZwuF-' },
      ],
    },
    {
      id: 2,
      image: require('../assets/thumbnails/lec2.jpg'),
      title: 'CSS',
      description: 'CSS Basics',
      play: 'playcircleo',
      progress: 60,
      lessons: 4,
      duration: '3h 15m',
      difficulty: 'Beginner',
      color: '#4ECDC4',
      secondaryColor: '#6ED5CC',
      playlist: [
        { id: '1', title: 'CSS Tutorial: Introduction to CSS ', videoUrl: 'https://youtu.be/ua24185-rcw?si=Ejt0hP4s11cZlMiL' },
        { id: '2', title: 'CSS Tutorial: Inline, Internal & External CSS', videoUrl: 'https://youtu.be/ArUL-He_AN0?si=nzTOhz6xr2ecgcCa' },
        { id: '3', title: 'CSS Tutorial: Selectors in CSS ', videoUrl: 'https://youtu.be/oPPym7UaSIo?si=Fh9yDBGC2StyS3vF' },
        { id: '4', title: 'CSS Tutorial: Using Chrome Developer Tools  ', videoUrl: 'https://youtu.be/buxedopZbKM?si=CZWTjIxhmFgpsczC' },
      ],
    },
    {
      id: 3,
      image: require('../assets/thumbnails/lec3.png'),
      title: 'JavaScript',
      description: 'JS Basics',
      play: 'playcircleo',
      progress: 30,
      lessons: 3,
      duration: '4h 20m',
      difficulty: 'Intermediate',
      color: '#FFD93D',
      secondaryColor: '#FFE066',
      playlist: [
        { id: '1', title: 'What is JavaScript?', videoUrl: 'https://example.com/js1' },
        { id: '2', title: 'Variables in JS', videoUrl: 'https://example.com/js2' },
        { id: '3', title: 'Functions & Events', videoUrl: 'https://example.com/js3' },
      ],
    },
    {
      id: 4,
      image: require('../assets/thumbnails/lec4.png'),
      title: 'Bootstrap',
      description: 'Bootstrap Basics',
      play: 'playcircleo',
      progress: 0,
      lessons: 3,
      duration: '2h 45m',
      difficulty: 'Beginner',
      color: '#A8E6CF',
      secondaryColor: '#B8EBD7',
      playlist: [
        { id: '1', title: 'Intro to Bootstrap', videoUrl: 'https://example.com/bs1' },
        { id: '2', title: 'Bootstrap Grid System', videoUrl: 'https://example.com/bs2' },
        { id: '3', title: 'Components & Layout', videoUrl: 'https://example.com/bs3' },
      ],
    },
    {
      id: 5,
      image: require('../assets/thumbnails/lec5.png'),
      title: 'Python Django',
      description: 'Python Django Basics',
      play: 'playcircleo',
      progress: 15,
      lessons: 3,
      duration: '5h 30m',
      difficulty: 'Advanced',
      color: '#B19CD9',
      secondaryColor: '#C1A8E1',
      playlist: [
        { id: '1', title: 'Intro to Django', videoUrl: 'https://example.com/django1' },
        { id: '2', title: 'Django Models', videoUrl: 'https://example.com/django2' },
        { id: '3', title: 'Templates & Views', videoUrl: 'https://example.com/django3' },
      ],
    },
    {
      id: 6,
      image: require('../assets/thumbnails/lec6.png'),
      title: 'PHP',
      description: 'PHP Basics',
      play: 'playcircleo',
      progress: 45,
      lessons: 3,
      duration: '3h 10m',
      difficulty: 'Intermediate',
      color: '#FFB6C1',
      secondaryColor: '#FFC4CB',
      playlist: [
        { id: '1', title: 'PHP Syntax', videoUrl: 'https://example.com/php1' },
        { id: '2', title: 'PHP Forms & Variables', videoUrl: 'https://example.com/php2' },
        { id: '3', title: 'PHP with MySQL', videoUrl: 'https://example.com/php3' },
      ],
    },
    {
      id: 7,
      image: require('../assets/thumbnails/lec7.png'),
      title: '.NET',
      description: '.Net Basics',
      play: 'playcircleo',
      progress: 70,
      lessons: 3,
      duration: '4h 50m',
      difficulty: 'Advanced',
      color: '#87CEEB',
      secondaryColor: '#9BD5EE',
      playlist: [
        { id: '1', title: 'Introduction to .NET', videoUrl: 'https://example.com/net1' },
        { id: '2', title: 'ASP.NET Basics', videoUrl: 'https://example.com/net2' },
        { id: '3', title: 'MVC Architecture', videoUrl: 'https://example.com/net3' },
      ],
    },
  ];

  const handleCardPress = (lecture) => {
    navigation.navigate('PlayList', { topic: lecture.title, playlist: lecture.playlist });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return '#4CAF50';
      case 'Intermediate': return '#FF9800';
      case 'Advanced': return '#F44336';
      default: return '#757575';
    }
  };

  const renderCard = (item) => (
    <TouchableOpacity 
      key={item.id} 
      style={[styles.card, { borderTopColor: item.color }]} 
      onPress={() => handleCardPress(item)}
    >
      {/* Header Section */}
      <View style={styles.cardHeader}>
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.cardImage} />
          <View style={[styles.playOverlay, { backgroundColor: item.color + '20' }]}>
            <Icon name="play" size={24} color={item.color} />
          </View>
        </View>
        
        {/* Difficulty Badge */}
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(item.difficulty) }]}>
          <Text style={styles.difficultyText}>{item.difficulty}</Text>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
        
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Icon name="book" size={12} color="#666" />
            <Text style={styles.statText}>{item.lessons} lessons</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="clockcircleo" size={12} color="#666" />
            <Text style={styles.statText}>{item.duration}</Text>
          </View>
        </View>

        {/* Progress Section */}
        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Progress</Text>
            <Text style={[styles.progressPercent, { color: item.color }]}>
              {item.progress}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { 
                  width: `${item.progress}%`, 
                  backgroundColor: item.color 
                }
              ]} 
            />
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: item.color }]}
          onPress={() => handleCardPress(item)}
        >
          <Text style={styles.actionButtonText}>
            {item.progress > 0 ? 'Continue' : 'Start'}
          </Text>
          <Icon name="arrowright" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Floating Elements */}
      <View style={[styles.floatingDot, { backgroundColor: item.secondaryColor }]} />
      <View style={[styles.floatingDot2, { backgroundColor: item.color + '30' }]} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.subHeading}>📚 Recent Lectures</Text>
        <View style={styles.headerStats}>
          <Text style={styles.statsText}>{lectureData.length} Courses</Text>
        </View>
      </View>

      {/* Cards Scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={200}
        snapToAlignment="start"
      >
        {lectureData.map(renderCard)}
      </ScrollView>

      {/* Footer */}
      <TouchableOpacity style={styles.viewAllButton}>
        <Text style={styles.viewAllText}>View All Courses</Text>
        <Icon name="arrowright" size={16} color="#007AFF" />
      </TouchableOpacity>
    </View>
  );
}

export default Lecture;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f7fa',
    width: '100%',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e3c72',
  },
  headerStats: {
    backgroundColor: '#e8f2ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statsText: {
    fontSize: 12,
    color: '#1e3c72',
    fontWeight: '600',
  },
  scrollContent: {
    paddingVertical: 8,
    paddingLeft: 2,
    paddingRight: 12,
  },
 card: {
  width: 240, 
  height: 260,
  marginHorizontal: 8,
  backgroundColor: '#ffffff',
  borderRadius: 20,
  overflow: 'hidden',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.15,
  shadowRadius: 20,
  elevation: 1,
  borderTopWidth: 4,
  position: 'relative',
},
  cardHeader: {
  position: 'relative',
  height: 110,
},
  imageContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  playOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backdropFilter: 'blur(10px)',
  },
  difficultyBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
  },
 cardContent: {
  padding: 12, 
},
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 4,
    fontWeight: '500',
  },
  progressSection: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 4,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  floatingDot: {
    position: 'absolute',
    top: 30,
    left: -10,
    width: 20,
    height: 20,
    borderRadius: 10,
    opacity: 0.6,
  },
  floatingDot2: {
    position: 'absolute',
    bottom: 50,
    right: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    opacity: 0.4,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    paddingVertical: 12,
    backgroundColor: '#e8f2ff',
    borderRadius: 12,
    marginHorizontal: 4,
  },
  viewAllText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
    marginRight: 8,
  },
});