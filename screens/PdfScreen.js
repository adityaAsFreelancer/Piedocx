import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as ScreenCapture from 'expo-screen-capture';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { BASE_URL } from '../utils/Services'; 

const { width } = Dimensions.get('window');

export default function PDFScreen() {
  const navigation = useNavigation();
  const [pdfList, setPdfList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const block = async () => {
      if (Platform.OS === 'android') {
        await ScreenCapture.preventScreenCaptureAsync();
      }
    };
    block();
    return () => {
      if (Platform.OS === 'android') {
        ScreenCapture.allowScreenCaptureAsync();
      }
    };
  }, []);
  useEffect(() => {
    fetchPdfs();
  }, []);

  const fetchPdfs = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/pdf`);
      setPdfList(res.data.data);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to fetch PDFs');
    } finally {
      setLoading(false);
    }
  };
  const viewPDF = (pdf) => {
    navigation.navigate('PDFViewer', { uri: pdf.url, name: pdf.title });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PDF Library</Text>
        <View style={{ width: 24 }} />
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 50 }} size="large" color="#0066cc" />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {pdfList.map((pdf) => (
            <TouchableOpacity key={pdf.id} style={styles.pdfCard} onPress={() => viewPDF(pdf)}>
              <Image
                source={{ uri: `${BASE_URL}/PDF/${pdf.thumbnail}` }}
                style={styles.thumbnail}
              />
              <View style={styles.pdfInfo}>
                <Text style={styles.pdfName}>{pdf.title}</Text>
                <Text style={styles.pdfSize}>{pdf.size || 'Unknown size'}</Text>
              </View>
              <Icon name="eye-outline" size={22} color="#0066cc" />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7fb' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0066cc',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: width * 0.05,
    fontWeight: 'bold',
    color: '#fff',
  },
  scrollContent: {
    padding: 16,
  },
  pdfCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  thumbnail: {
    width: 50,
    height: 60,
    marginRight: 14,
    resizeMode: 'contain',
  },
  pdfInfo: {
    flex: 1,
  },
  pdfName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  pdfSize: {
    fontSize: 12,
    color: '#888',
  },
});
