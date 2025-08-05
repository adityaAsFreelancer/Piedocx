import React, { useState } from 'react';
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
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { WebView } from 'react-native-webview';

const { height } = Dimensions.get('window');

const getYouTubeVideoId = (url) => {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

const getYouTubeThumbnail = (url) => {
  const videoId = getYouTubeVideoId(url);
  return videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : null;
};

const getYouTubeEmbedUrl = (url) => {
  const videoId = getYouTubeVideoId(url);
  return videoId
    ? `https://www.youtube.com/embed/${videoId}?playsinline=1&controls=1&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1`
    : url;
};

export default function PlaylistScreen({ route }) {
  const { topic, playlist } = route.params;
  const navigation = useNavigation();
  const [selectedVideoUrl, setSelectedVideoUrl] = useState(playlist?.[0]?.videoUrl || '');

  const webViewProps = {
    source: { uri: getYouTubeEmbedUrl(selectedVideoUrl) },
    javaScriptEnabled: true,
    allowsFullscreenVideo: true,
    onShouldStartLoadWithRequest: (request) => {
      if (
        request.url.includes('youtube.com/embed/') ||
        request.url.includes('youtube.com/watch') ||
        request.url.includes('googleapis.com') ||
        request.url.includes('googlevideo.com')
      ) {
        return true;
      }
      return false;
    },
    onNavigationStateChange: (navState) => {
      if (navState.url.includes('youtube.com') && !navState.url.includes('embed')) {
        return false;
      }
    },
    injectedJavaScript: `
      (function() {
        const style = document.createElement('style');
        style.innerHTML = \`
          .ytp-youtube-button,
          .ytp-watermark,
          .ytp-title-link,
          .ytp-show-cards-title {
            display: none !important;
          }
        \`;
        document.head.appendChild(style);
      })();
      true;
    `,
  };

  const renderItem = ({ item }) => {
    const thumbnailUrl = getYouTubeThumbnail(item.videoUrl);

    return (
      <TouchableOpacity
        style={[
          styles.videoCard,
          selectedVideoUrl === item.videoUrl && styles.activeCard,
        ]}
        onPress={() => setSelectedVideoUrl(item.videoUrl)}
      >
        <View style={styles.thumbnailContainer}>
          {thumbnailUrl ? (
            <Image
              source={{ uri: thumbnailUrl }}
              style={styles.thumbnail}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.thumbnail, styles.placeholderThumbnail]}>
              <Icon name="videocam-outline" size={24} color="#666" />
            </View>
          )}
        </View>

        <View style={styles.textContent}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.url} numberOfLines={1}>
            {item.videoUrl}
          </Text>
        </View>

        <View style={styles.playIconContainer}>
          <Icon
            name={selectedVideoUrl === item.videoUrl ? 'pause-circle' : 'play-circle'}
            size={32}
            color="#1e3c72"
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#1e3c72" barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{topic} Playlist</Text>
      </View>

      {/* Video Player */}
      {selectedVideoUrl ? (
        <View style={styles.videoPlayer}>
          <WebView {...webViewProps} style={{ flex: 1 }} />
        </View>
      ) : (
        <View style={styles.emptyVideoContainer}>
          <Icon name="play-circle-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Select a video to play</Text>
        </View>
      )}

      {/* Playlist */}
      <FlatList
        data={playlist}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No videos found for this playlist.</Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef3f7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e3c72',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 15,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 15,
  },
videoPlayer: {
  width: '98%',
  height: 280, // ✅ you can set this to 200, 220, or 250 as needed
  alignSelf: 'center',
  backgroundColor: '#000',
  borderWidth: 1,
  borderColor: '#ccc',
  marginTop: 8,
  overflow: 'hidden',
},
  emptyVideoContainer: {
    height: height * 0.025,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    marginTop: 15,
  },
  listContainer: {
    padding: 10,
  },
  videoCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 3,
    shadowOffset: { width: 6, height: 2 },
    shadowRadius: 5,
  },
  activeCard: {
    borderColor: '#1e3c72',
    borderWidth: .1,
  },
  thumbnailContainer: {
    marginRight: 12,
  },
  thumbnail: {
    width: 100,
    height: 60,
    borderRadius: 3,
    backgroundColor: '#f0f0f0',
  },
  placeholderThumbnail: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContent: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    lineHeight: 20,
  },
  url: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  playIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginVertical: 20,
  },
});
