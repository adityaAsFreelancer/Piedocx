import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
} from 'react-native';
const { width } = Dimensions.get('window');
function Client() {
  const scrollAnim = useRef(new Animated.Value(0)).current;
  const logos = [
    require('../assets/clients/c1.png'),
    require('../assets/clients/c2.png'),
    require('../assets/clients/c3.png'),
    require('../assets/clients/c4.png'),
    require('../assets/clients/c5.png'),
    require('../assets/clients/c6.png'),
    require('../assets/clients/c7.png'),
    require('../assets/clients/c8.png'),
    require('../assets/clients/c9.png'),
    require('../assets/clients/c10.png'),
    require('../assets/clients/c11.png'),
  ];

  const duplicatedLogos = [...logos, ...logos]; // for seamless loop
  useEffect(() => {
    const animate = () => {
      scrollAnim.setValue(0);
      Animated.timing(scrollAnim, {
        toValue: -width,
        duration: 12000,
        useNativeDriver: true,
      }).start(() => animate());
    };
    animate();
  }, []);
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🌟 Our Trusted Clients</Text>
      <View style={styles.marqueeContainer}>
        <Animated.View
          style={[
            styles.marqueeContent,
            { transform: [{ translateX: scrollAnim }] },
          ]}
        >
          {duplicatedLogos.map((logo, index) => (
            <Image key={index} source={logo} style={styles.logo} />
          ))}
        </Animated.View>
      </View>
    </View>
  );
}
export default Client;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f0f4f8',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e3c72',
    marginBottom: 10,
  },
  marqueeContainer: {
    overflow: 'hidden',
    height: 60,
  },
  marqueeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 60,
    marginRight: 16,
    resizeMode: 'contain',
  },
});
