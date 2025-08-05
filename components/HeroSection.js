import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, Dimensions, Image } from 'react-native';

const { width } = Dimensions.get('window');

const images = [
  require('../assets/hero/hero1.jpg'),
  require('../assets/hero/hero2.png'),
  require('../assets/hero/hero3.png'),
];

export default function HeroSection() {
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);

      // Step 1: Fade out current image
      fadeAnim.setValue(1);
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 2000,
        useNativeDriver: true,
      }).start(() => {
        // Step 2: Move next to current
        setCurrentIndex(nextIndex);
        setNextIndex((nextIndex + 1) % images.length);
        setIsTransitioning(false);
      });
    }, 8000);

    return () => clearInterval(interval);
  }, [currentIndex, nextIndex]);

  return (
    <View style={styles.hero}>
      {/* Background image (new one) */}
      <Image
        source={images[nextIndex]}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Top image (current one fading out) */}
      <Animated.Image
        source={images[currentIndex]}
        style={[styles.image, { opacity: fadeAnim }]}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 230,
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#000', // fallback background to avoid white flash
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
});
