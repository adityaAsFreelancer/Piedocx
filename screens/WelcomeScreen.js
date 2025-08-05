import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width: ScreenWidth, height: ScreenHeight } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const slideDownAnim = useRef(new Animated.Value(-200)).current;
  const slideRightAnim = useRef(new Animated.Value(-ScreenWidth)).current;
  const slideAnim = useRef(new Animated.Value(ScreenWidth)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Animate logo and text
    Animated.sequence([
      Animated.timing(slideDownAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideRightAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(slideAnim, {
      toValue: (ScreenWidth - ScreenWidth * 0.8) / 2,
      duration: 3000,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }).start(() => {
        navigation.replace('Signup'); // ✅ Always go to Signup
      });
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient colors={['#dbeafe', '#3b82f6']} style={{ flex: 1 }}>
      <Animated.View style={[styles.container, { opacity: opacityAnim }]}>
        <Animated.Image
          source={require('../assets/images/piedocx_logo.png')}
          style={[styles.logo, { transform: [{ translateY: slideDownAnim }] }]}
        />
        <Animated.Text
          style={[styles.title, { transform: [{ translateX: slideRightAnim }] }]}
        >
          Welcome to
        </Animated.Text>
        <Animated.Text
          style={[styles.company, { transform: [{ translateX: slideAnim }] }]}
        >
          Piedocx Technologies Pvt. Ltd.
        </Animated.Text>
        <Text style={styles.poweredBy}>
          Powered by Piedocx Technologies Pvt. Ltd.
        </Text>
      </Animated.View>
    </LinearGradient>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: ScreenWidth * 0.05,
  },
  logo: {
    width: ScreenWidth * 0.5,
    height: ScreenWidth * 0.5,
    marginBottom: ScreenHeight * 0.03,
    resizeMode: 'contain',
    shadowColor: '#60a5fa',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: ScreenWidth * 0.08,
    fontWeight: 'bold',
    color: '#1d4ed8',
    textAlign: 'center',
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 10,
  },
  company: {
    fontSize: ScreenWidth * 0.06,
    color: '#1e40af',
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
    paddingEnd: 80,
  },
  poweredBy: {
    position: 'absolute',
    bottom: ScreenHeight * 0.03,
    fontSize: ScreenWidth * 0.035,
    color: 'black',
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
    opacity: 0.7,
  },
});
