import { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  BackHandler,
  Alert,
} from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import {
  Ionicons,
  MaterialIcons,
  FontAwesome,
} from '@expo/vector-icons';
import { useSelector } from 'react-redux';

import BottomTabs from '../components/BottomTab';
import CertificateFormScreen from '../screens/CertificateForm';
import PdfListScreen from '../screens/PdfScreen';
import HelperContactScreen from '../screens/HelperScreen';
import CertificateScreen from '../screens/DownloadCertificate';
import TestListScreen from '../screens/TestListScreen';

const Drawer = createDrawerNavigator();

function CustomDrawerHeader() {
  const student = useSelector((state) => state?.authStore?.auth);
  const navigation = useNavigation();

  useEffect(() => {
    const backAction = () => {
      const state = navigation.getState();
      const currentRoute = state.routes[state.index]?.name;

      if (currentRoute === 'Home') {
        Alert.alert('Hold on!', 'Are you sure you want to exit the app?', [
          {
            text: 'Cancel',
            onPress: () => null,
            style: 'cancel',
          },
          { text: 'YES', onPress: () => BackHandler.exitApp() },
        ]);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  const data = student?.data;

  return (
    <View style={styles.headerContainer}>
      <Image
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
        }}
        style={styles.profileImage}
      />
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.profileName}>{data?.name || 'Aditya Kumar'}</Text>
        <Text style={styles.profileId}>23</Text>
      </View>
      <View style={styles.rightArrow}>
        <Ionicons name="arrow-forward-circle" size={26} color="#fff" />
      </View>
    </View>
  );
}

const openLink = async (url) => {
  const supported = await Linking.canOpenURL(url);
  if (supported) await Linking.openURL(url);
};

function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <CustomDrawerHeader />

      <View style={styles.menuContainer}>
        <DrawerItem
          label="Home"
          onPress={() => props.navigation.navigate('Home')}
          icon={() => <Ionicons name="home" size={20} color="#000" />}
          labelStyle={styles.menuLabel}
          style={styles.menuItem}
        />

        <DrawerItem
          label="Apply Free Certificate"
          onPress={() => props.navigation.navigate('certificateform')}
          icon={() => (
            <MaterialIcons name="assignment" size={20} color="#000" />
          )}
          labelStyle={styles.menuLabel}
          style={styles.menuItem}
        />

        <DrawerItem
          label="Free PDFs"
          onPress={() => props.navigation.navigate('freepdf')}
          icon={() => (
            <MaterialIcons name="picture-as-pdf" size={20} color="#000" />
          )}
          labelStyle={styles.menuLabel}
          style={styles.menuItem}
        />

        <DrawerItem
          label="Download Free Certificate"
          onPress={() => props.navigation.navigate('DownloadCertificate')}
          icon={() => (
            <MaterialIcons name="file-download" size={20} color="#000" />
          )}
          labelStyle={styles.menuLabel}
          style={styles.menuItem}
        />

        <DrawerItem
          label="Free Test Series"
          onPress={() => props.navigation.navigate('testlist')}
          icon={() => (
            <MaterialIcons
              name="assignment-turned-in"
              size={20}
              color="#000"
            />
          )}
          labelStyle={styles.menuLabel}
          style={styles.menuItem}
        />

        <DrawerItem
          label="Help & Support"
          onPress={() => props.navigation.navigate('Helper')}
          icon={() => (
            <MaterialIcons name="help-outline" size={20} color="#000" />
          )}
          labelStyle={styles.menuLabel}
          style={styles.menuItem}
        />
      </View>

      <View style={styles.divider} />

      <View style={styles.footerContainer}>
        <View style={styles.socialIconsRow}>
          <TouchableOpacity
            style={styles.socialIcon}
            onPress={() => openLink('https://facebook.com')}
          >
            <FontAwesome name="facebook" size={18} color="#3b5998" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialIcon}
            onPress={() => openLink('https://linkedin.com')}
          >
            <FontAwesome name="linkedin" size={18} color="#0077b5" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialIcon}
            onPress={() => openLink('https://instagram.com')}
          >
            <FontAwesome name="instagram" size={18} color="#C13584" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialIcon}
            onPress={() => openLink('https://youtube.com')}
          >
            <FontAwesome name="youtube" size={18} color="#FF0000" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.shareButton}>
          <FontAwesome name="share-alt" size={20} color="#fff" />
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#fff',
          width: 270,
        },
      }}
    >
      <Drawer.Screen name="Home" component={BottomTabs} />
      <Drawer.Screen name="certificateform" component={CertificateFormScreen} />
      <Drawer.Screen name="freepdf" component={PdfListScreen} />
      <Drawer.Screen name="Helper" component={HelperContactScreen} />
      <Drawer.Screen name="DownloadCertificate" component={CertificateScreen} />
      <Drawer.Screen name="testlist" component={TestListScreen} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#003366',
    padding: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
  },
  profileName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  profileId: {
    color: '#fff',
    fontSize: 12,
  },
  rightArrow: {
    marginLeft: 'auto',
    backgroundColor: '#003366',
    padding: 6,
    borderRadius: 20,
  },
  menuContainer: {
    flex: 1,
    marginTop: 10,
  },
  menuItem: {
    marginVertical: 0,
    paddingVertical: 0,
  },
  menuLabel: {
    fontSize: 14,
    color: '#000',
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  footerContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  socialIconsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  socialIcon: {
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    padding: 10,
  },
  shareButton: {
    backgroundColor: '#003366',
    padding: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareText: {
    color: '#fff',
    marginLeft: 10,
    fontWeight: 'bold',
  },
});
