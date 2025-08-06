import { BASE_URL } from '../utils/Services';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import axios from 'axios';

const { width } = Dimensions.get('window');

function Lecture() {
  const navigation = useNavigation();
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLectures();
  }, []);

  const fetchLectures = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/admin-playlist-all`); 
      const result = res?.data;
      if (Array.isArray(result)) {
        setLectures(result);
      } else {
        setLectures([]);
      }
    } catch (error) {
      console.error('Error fetching lectures:', error.message);
      setLectures([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCardPress = (lecture) => {
    navigation.navigate('PlayList', { 
      topic: lecture.title,  
      playlist: lecture.videos 
    });
  };
  

  const handleViewAllPress = () => {
    // Navigate to a full courses screen
    navigation.navigate('AllCourses');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner': return '#4CAF50';
      case 'intermediate': return '#FF9800';
      case 'advanced': return '#F44336';
      default: return '#757575';
    }
  };

  const getVideoCount = (videos) => {
    return Array.isArray(videos) ? videos.length : 0;
  };

  const calculateProgress = (videos) => {
    // This is a placeholder calculation
    // You can implement actual progress tracking based on your app's logic
    return Math.floor(Math.random() * 100);
  };

  const renderCard = (item, index) => (
    <TouchableOpacity
      key={item.id || index}
      style={[styles.card, { borderTopColor: item.color || '#007AFF' }]}
      onPress={() => handleCardPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.cardHeader}>
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: item.image }} 
            style={styles.cardImage} 
            defaultSource={require('../assets/icon.png')} 
            onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
          />
          <View style={[styles.playOverlay, { backgroundColor: (item.color || '#007AFF') + '20' }]}>
            <Icon name="play" size={24} color={item.color || '#007AFF'} />
          </View>
        </View>
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(item.difficulty) }]}>
          <Text style={styles.difficultyText}>{item.difficulty || 'Beginner'}</Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title || 'Course Title'}
        </Text>
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description || 'Course description not available'}
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Icon name="book" size={12} color="#666" />
            <Text style={styles.statText}>
              {getVideoCount(item.videos)} lessons
            </Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="clockcircleo" size={12} color="#666" />
            <Text style={styles.statText}>{item.duration || 'N/A'}</Text>
          </View>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Progress</Text>
            <Text style={[styles.progressPercent, { color: item.color || '#007AFF' }]}>
              {item.progress || calculateProgress(item.videos)}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${item.progress || calculateProgress(item.videos)}%`,
                  backgroundColor: item.color || '#007AFF',
                },
              ]}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: item.color || '#007AFF' }]}
          onPress={() => handleCardPress(item)}
        >
          <Text style={styles.actionButtonText}>
            {(item.progress || 0) > 0 ? 'Continue' : 'Start'}
          </Text>
          <Icon name="arrowright" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={[styles.floatingDot, { backgroundColor: item.secondaryColor || '#e3f2fd' }]} />
      <View style={[styles.floatingDot2, { backgroundColor: (item.color || '#007AFF') + '30' }]} />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading courses...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subHeading}>📚 Recent Lectures</Text>
        <View style={styles.headerStats}>
          <Text style={styles.statsText}>
            {Array.isArray(lectures) ? lectures.length : 0} Courses
          </Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={240}
        snapToAlignment="start"
      >
        {Array.isArray(lectures) && lectures.length > 0 ? (
          lectures.map(renderCard)
        ) : (
          <View style={styles.emptyState}>
            <Icon name="book" size={48} color="#ccc" />
            <Text style={styles.emptyText}>No courses available</Text>
          </View>
        )}
      </ScrollView>

      <TouchableOpacity 
        style={styles.viewAllButton}
        onPress={handleViewAllPress}
      >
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
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 200,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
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
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    width: width - 24,
    height: 200,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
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