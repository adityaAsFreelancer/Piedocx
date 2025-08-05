import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

export default function PDFViewer({ route }) {
  const { uri } = route.params;

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: `https://docs.google.com/gview?embedded=true&url=${uri}` }}
        startInLoadingState
        renderLoading={() => (
          <ActivityIndicator size="large" color="#0066cc" style={{ marginTop: 20 }} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
