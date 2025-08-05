import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const boxWidth = width * 0.6;
const boxHeight = width * 0.28;

const services = [
  { name: 'Cloud Computing', icon: 'cloud-outline', color: '#80DEEA' },
  { name: 'IoT with AI & ML', icon: 'robot', color: '#F48FB1' },
  { name: 'Web Development', icon: 'web', color: '#CE93D8' },
  { name: 'Apprenticeship', icon: 'account-tie', color: '#A5D6A7' },
  { name: 'Winter Training', icon: 'snowflake', color: '#81D4FA' },
  { name: 'Summer Training', icon: 'weather-sunny', color: '#FFE082' },
];

const ServicesScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🚀 Our Premium Services</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollWrapper}
        inverted
      >
        {services.map((service, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, { borderColor: service.color }]}
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('Enrollment', { serviceName: service.name })
            }
          >
            <Icon name={service.icon} size={36} color={service.color} />
            <Text style={[styles.cardText, { color: service.color }]}>{service.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default ServicesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingVertical: 15,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e3c72',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  scrollWrapper: {
    paddingHorizontal: 12,
    flexDirection: 'row-reverse',
  },
  card: {
    width: boxWidth,
    height: boxHeight,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    borderWidth: 2,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity:2,
    shadowRadius: 3,
  },
  cardText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
});
