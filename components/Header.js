import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Header() {
  const [searchText, setSearchText] = useState('');
  const navigation = useNavigation();

  const handleSearch = () => {
    console.log('Searching:', searchText);
  };
  const handleNotificationPress = () => {
    navigation.navigate('Notification');
  };
  const openDrawer = () => {
    navigation.openDrawer();
  };
  return (
    <View>
      {/* Gradient background for header */}
      <LinearGradient colors={['#dbeafe', '#60a5fa']} style={styles.header}>
        <TouchableOpacity onPress={openDrawer}>
          <Icon name="menu" size={28} color="#003366" />
        </TouchableOpacity>
        <Image
          source={require('../assets/images/piedocx_logo.png')}
          style={styles.logo}
        />
        <View style={{ flex: 1, alignItems: 'flex-end' }}>
          <TouchableOpacity onPress={handleNotificationPress}>
            <Icon name="notifications" size={26} color="#003366" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search here..."
          placeholderTextColor="#888"
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity onPress={handleSearch}>
          <Icon name="search" size={24} color="#003366" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  header: {
    height: 85,
    width: '100%',
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    backgroundColor: 'transparent',
    boxSizing: "border-box",
  },
  logo: {
    width: 100,
    height: 45,
    resizeMode: 'contain',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    marginTop: 5,
    marginHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },
});
