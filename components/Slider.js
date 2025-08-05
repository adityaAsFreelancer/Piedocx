import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  ScrollView,
  Text,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function Slider() {
  const data = [
    { image: require('../assets/svg/html.png'), label: 'HTML' },
    { image: require('../assets/svg/css.png'), label: 'CSS' },
    { image: require('../assets/svg/js.png'), label: 'JavaScript' },
    { image: require('../assets/svg/db.png'), label: 'Database' },
    { image: require('../assets/svg/bootstrap.png'), label: 'Bootstrap' },
    { image: require('../assets/svg/Flutter.png'), label: 'Flutter' },
    { image: require('../assets/svg/AWS.png'), label: 'AWS' },
    { image: require('../assets/svg/Java.png'), label: 'Java' },
    { image: require('../assets/svg/Python.png'), label: 'Python' },
    { image: require('../assets/svg/React.png'), label: 'React' },
    { image: require('../assets/svg/Redux.png'), label: 'Redux' },
    { image: require('../assets/svg/Node.js.png'), label: 'Node' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {data.map((item, index) => (
          <View key={index} style={styles.item}>
            <LinearGradient
              colors={['#e0f7fa', '#ffffff']}
              style={styles.circle}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Image source={item.image} style={styles.innerImage} />
            </LinearGradient>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingTop: 15,
    paddingBottom: 10,
    paddingLeft: 15,
    backgroundColor: '#f0f4f8',
    width: '100%',
  },
  item: {
    alignItems: 'center',
    marginRight: 18,
  },
  circle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    shadowOffset: { width: 1, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 4.84,
    elevation: 4,
  },
  innerImage: {
    width: 40,
    height: 50,
    resizeMode: 'contain',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    width: 70,
  },
});
