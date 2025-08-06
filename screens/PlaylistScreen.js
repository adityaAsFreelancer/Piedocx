import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Dimensions,
  Image,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { WebView } from 'react-native-webview';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { height } = Dimensions.get('window');

// Extract YouTube video ID
const getYouTubeVideoId = (url) => {
  if (!url) return null;
  const patterns = [
    /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([a-zA-Z0-9_-]{11})(?:\?.*)?/,
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?.*v=([a-zA-Z0-9_-]{11})(?:&.*)?/, // Corrected this line
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]{11})(?:\?.*)?/,
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/v\/([a-zA-Z0-9_-]{11})(?:\?.*)?/
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) return match[1];
  }
  return null;
};

// Get YouTube thumbnail
const getYouTubeThumbnail = (url) => {
  const videoId = getYouTubeVideoId(url);
  return videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : null;
};

// Get embed URL with autoplay
const getYouTubeEmbedUrl = (url) => {
  const videoId = getYouTubeVideoId(url);
  if (!videoId) return url;
  
  return `https://www.youtube.com/embed/${videoId}?playsinline=1&controls=1&rel=0&autoplay=1`;
};

export default function PlaylistScreen({ route }) {
  const { topic, playlist } = route.params || { topic: 'Default', playlist: [] };
  const navigation = useNavigation();
  const webViewRef = useRef(null);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState(playlist?.[0]?.url || '');
  const [isLoading, setIsLoading] = useState(false);

  // Set up LayoutAnimation for list items
  useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  }, [playlist]);

  const webViewProps = {
    ref: webViewRef,
    source: { uri: getYouTubeEmbedUrl(selectedVideoUrl) }, 
    javaScriptEnabled: true,
    domStorageEnabled: true,
    allowsFullscreenVideo: true,
    allowsInlineMediaPlayback: true,
    mediaPlaybackRequiresUserAction: false,
    mixedContentMode: 'compatibility',
    originWhitelist: ['*'],
    onShouldStartLoadWithRequest: (request) => {
      if (request.url.includes('youtube.com/watch') || 
          request.url.includes('youtube.com/channel') ||
          request.url.includes('youtube.com/user') ||
          request.url.includes('youtube.com/c/') ||
          request.url.includes('youtube://') ||
          request.url.includes('vnd.youtube://')) {
        return false;
      }
      const allowedDomains = ['youtube.com/embed', 'googleapis.com', 'googlevideo.com', 'ytimg.com', 'ggpht.com'];
      return allowedDomains.some((domain) => request.url.includes(domain));
    },
    onNavigationStateChange: (navState) => {
      if (navState.url.includes('youtube.com/watch')) return false;
    },
    injectedJavaScript: `
      (function() {
        try {
          const style = document.createElement('style');
          style.innerHTML = \`
            .ytp-youtube-button,
            .ytp-watermark,
            .ytp-title-link,
            .ytp-show-cards-title,
            .ytp-cards-teaser,
            .ytp-endscreen-content,
            .ytp-ce-element,
            .ytp-suggeste-item,
            .ytp-pause-overlay,
            .ytp-scroll-min,
            a[data-sessionlink*="feature=player-title"] {
              display: none !important;
            }
          \`;
          document.head.appendChild(style);
        } catch (error) {
          console.log('Injected error:', error);
        }
      })();
      true;
    `,
    onError: (e) => {
      Alert.alert('Error', 'Failed to load video.');
    },
    onHttpError: (e) => {
      console.warn('HTTP Error:', e.nativeEvent.statusCode);
    },
  };

  const handleVideoSelect = (url) => {
    if (url !== selectedVideoUrl) {
      setIsLoading(true);
      setSelectedVideoUrl(url);
      setTimeout(() => setIsLoading(false), 1000);
    }
  };

  const renderItem = ({ item, index }) => {
    if (!item || !item.url) return null;
    const thumbnailUrl = getYouTubeThumbnail(item.url);
    const isSelected = selectedVideoUrl === item.url;
    return (
      <TouchableOpacity
        style={[styles.videoCard, isSelected && styles.activeCard]}
        onPress={() => handleVideoSelect(item.url)}
      >
        <View style={styles.thumbnailContainer}>
          {thumbnailUrl ? (
            <Image source={{ uri: thumbnailUrl }} style={styles.thumbnail} />
          ) : (
            <View style={styles.thumbnail}><Icon name="videocam" size={24} color="#999" /></View>
          )}
        </View>
        <View style={{ flex: 1, marginLeft: 15 }}>
          <Text style={styles.title} numberOfLines={2}>{item.title || `Video ${index + 1}`}</Text>
        </View>
        <Icon name="play-circle" size={30} color={isSelected ? '#4A90E2' : '#B0B0B0'} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#2D3A56" barStyle="light-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{topic} Playlist</Text>
      </View>

      {selectedVideoUrl ? (
        <View style={styles.videoPlayer}>
          {isLoading && (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Loading video...</Text>
            </View>
          )}
          <WebView {...webViewProps} style={{ flex: 1 }} />
        </View>
      ) : (
        <View style={styles.emptyVideoContainer}>
          <Icon name="play-circle-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Select a video to play</Text>
        </View>
      )}

      <FlatList
        data={playlist || []}
        keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyListView}>
            <Text style={styles.emptyText}>No videos found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F5F5F5'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2D3A56',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  backButton: {
    paddingRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  videoPlayer: {
    width: '90%',
    height: height * 0.28,
    alignSelf: 'center',
    backgroundColor: '#000',
    borderRadius: 15,
    marginTop: 20,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
  },
  emptyVideoContainer: {
    height: height * 0.28,
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E0E0E0',
    marginTop: 20,
    borderRadius: 15,
  },
  listContainer: { 
    padding: 20,
  },
  videoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  activeCard: {
    borderColor: '#4A90E2',
    borderWidth: 2,
    backgroundColor: '#E8F2FF',
  },
  thumbnailContainer: { marginRight: 15 },
  thumbnail: { 
    width: 120,
    height: 70, 
    borderRadius: 8
  },
  title: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#333'
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    marginTop: 10,
    textAlign: 'center',
  },
  emptyListView: {
    alignItems: 'center',
    marginTop: 40
  },
});