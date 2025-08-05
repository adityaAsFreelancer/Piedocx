import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Ionicons';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function CustomDrawer(props) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawer}>
      {/* Top Profile Section */}
      <View style={styles.profileSection}>
        <Image
          source={require('../assets/images/user.png')}
          style={styles.profileImage}
        />
        <Text style={styles.username}>Hello, Aditya</Text>
      </View>

      {/* Drawer Items */}
      <View style={styles.drawerList}>
        <DrawerItemList {...props} />
      </View>

      {/* Logout */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => alert('Logged out')}
        >
          <Icon name="exit-outline" size={SCREEN_WIDTH * 0.05} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  drawer: {
    flex: 1,
    backgroundColor: '#1e3c72',
  },
  profileSection: {
    paddingVertical: SCREEN_HEIGHT * 0.04,
    alignItems: 'center',
    backgroundColor: '#16224f',
  },
  profileImage: {
    height: SCREEN_WIDTH * 0.18,
    width: SCREEN_WIDTH * 0.18,
    borderRadius: SCREEN_WIDTH * 0.09,
    marginBottom: SCREEN_HEIGHT * 0.015,
  },
  username: {
    color: '#fff',
    fontSize: SCREEN_WIDTH * 0.045,
    fontWeight: 'bold',
  },
  drawerList: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: SCREEN_HEIGHT * 0.01,
  },
  footer: {
    padding: SCREEN_WIDTH * 0.05,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    backgroundColor: '#fff',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff4d4d',
    paddingVertical: SCREEN_HEIGHT * 0.012,
    paddingHorizontal: SCREEN_WIDTH * 0.04,
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    marginLeft: SCREEN_WIDTH * 0.025,
    fontWeight: '600',
    fontSize: SCREEN_WIDTH * 0.04,
  },
});
