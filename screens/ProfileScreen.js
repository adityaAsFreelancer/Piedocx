import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { setAuth ,logout} from '../redux/slices/authSlice';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { BASE_URL } from '../utils/Services';
import { CommonActions } from '@react-navigation/native';

const BASE_IMAGE_URL = `${BASE_URL}/profilepics`;

const ProfileScreen = () => {
  const navigation = useNavigation();

  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const auth = useSelector((state) => state?.authStore?.auth);
  const [user, setUser] = useState(auth?.data || null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchUpdatedUser = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/get-profile/${auth?.data?.uuid}`);
        dispatch(setAuth({ data: res.data }));
        setUser(res.data);
      } catch (error) {
        console.log('❌ Error fetching profile:', error?.message);
      }
    };

    if (isFocused && auth?.data?.uuid) {
      fetchUpdatedUser();
    }
  }, [isFocused, user]);

const handleLogout = () => {
  dispatch(logout());
  navigation.reset({
  index: 0,
  routes: [{ name: 'Login' }],
});

};

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#000' }}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <LinearGradient colors={['#4A90E2', '#007AFF']} style={styles.header}>
          <Image
            source={
              !imageError && user?.profile
                ? { uri: `${BASE_IMAGE_URL}/${user?.profile}?t=${new Date().getTime()}` }
                : require('../assets/images/profile_logo.png')
            }
            style={styles.profileImage}
            onError={() => setImageError(true)}
          />
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>

          {/* Moved Edit Profile Button here */}
          <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('EditProfile')}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Options Card */}
        <View style={styles.card}>
          <ProfileOption label="Change Password" icon="lock-outline" onPress={() => navigation.navigate('changepassword')} />
          <ProfileOption label="Notifications" icon="notifications-none" onPress={() => navigation.navigate('Notification')} />
          <ProfileOption label="Logout" icon="logout" onPress={handleLogout} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const ProfileOption = ({ label, icon, onPress }) => (
  <TouchableOpacity style={styles.optionRow} onPress={onPress}>
    <View style={styles.iconWrap}>
      <Icon name={icon} size={22} color="#4A90E2" />
    </View>
    <Text style={styles.optionText}>{label}</Text>
    <Icon name="keyboard-arrow-right" size={24} color="#999" style={{ marginLeft: 'auto' }} />
  </TouchableOpacity>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f2f4f7' },
  scrollContent: { paddingBottom: 30 },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: '#007AFF',
  },
  profileImage: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#fff',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  email: {
    fontSize: 13,
    color: '#e0e0e0',
    marginBottom: 10,
  },
  editBtn: {
    marginTop: 10,
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  editText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  card: {
    marginTop: 20,
    marginHorizontal: 20,
    borderRadius: 16,
    backgroundColor: '#fff',
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E9F1FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});
