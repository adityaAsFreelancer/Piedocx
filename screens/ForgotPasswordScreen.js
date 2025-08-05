import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { BASE_URL } from '../utils/Services';
import axios from 'axios';
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const schema = yup.object().shape({
  email: yup.string().required('Email is required').email('Enter a valid email'),
});
export default function ForgotPasswordScreen({ navigation }) {
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${BASE_URL}/send-otp`, { email: data.email });
      if (response.data.success==true) {
        Alert.alert(
          'OTP Sent',
          response.data.message || 'OTP has been sent to your email address.',
          [{ 
            text: 'OK', 
            onPress: () => navigation.navigate('ResetPassword', { email: data.email }) 
          }]
        );
      } else {
        Alert.alert('Error', response.data.message || 'Failed to send OTP. Please try again.');
      }
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Something went wrong. Please try again later.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#dbeafe', '#60a5fa']} style={styles.gradient}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <BlurView intensity={50} tint="light" style={styles.formContainer}>
            <View style={styles.logoContainer}>
              <Image
                source={require('../assets/images/user.png')}
                style={styles.logo}
              />
            </View>
            
            <Text style={styles.title}>Forgot Password</Text>
            <Text style={styles.subtitle}>
              Enter your email address and we'll send you an OTP to reset your password.
            </Text>

            <FormInput
              name="email"
              control={control}
              placeholder="Enter your email address"
              icon="email"
              keyboardType="email-address"
              error={errors.email}
            />

            <TouchableOpacity 
              style={[styles.button, isLoading && styles.buttonDisabled]} 
              onPress={handleSubmit(onSubmit)}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? 'SENDING OTP...' : 'SEND OTP'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Back to Login</Text>
            </TouchableOpacity>
          </BlurView>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const FormInput = ({ name, control, placeholder, icon, error, ...rest }) => (
  <View style={styles.inputWrapper}>
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <View style={styles.inputContainer}>
          <Icon name={icon} size={24} style={styles.icon} />
          <View style={styles.separator} />
          <TextInput
            placeholder={placeholder}
            value={value}
            onChangeText={onChange}
            style={styles.input}
            placeholderTextColor="#666"
            {...rest}
          />
        </View>
      )}
    />
    {error && <Text style={styles.errorText}>{error.message}</Text>}
  </View>
);

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  container: {
    paddingHorizontal: SCREEN_WIDTH * 0.07,
    flexGrow: 1,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 0,
    zIndex: 10,
    position: 'absolute',
    top: SCREEN_HEIGHT * -0.08,
    alignSelf: 'center',
  },
  logo: {
    width: SCREEN_WIDTH * 0.25,
    height: SCREEN_WIDTH * 0.25,
    resizeMode: 'contain',
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#f0f9ff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  formContainer: {
    width: '90%',
    maxWidth: 400,
    padding: SCREEN_WIDTH * 0.05,
    paddingTop: SCREEN_WIDTH * 0.05 + SCREEN_WIDTH * 0.13,
    marginVertical: SCREEN_HEIGHT * 0.02,
    borderColor: '#60a5fa',
    borderWidth: 0.8,
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
    color: '#1e3a8a',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#64748b',
    lineHeight: 20,
  },
  inputWrapper: {
    marginBottom: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#60a5fa',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    paddingHorizontal: 10,
  },
  icon: {
    color: '#444',
    marginRight: 10,
  },
  separator: {
    width: 1,
    height: 28,
    backgroundColor: '#60a5fa',
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 16,
    color: '#000',
  },
  errorText: {
    color: 'red',
    fontSize: 13,
    marginTop: 4,
    marginLeft: 4,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 13,
    borderRadius: 6,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: '#94a3b8',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 17,
  },
  link: {
    marginTop: 18,
    fontSize: 15,
    textAlign: 'center',
    color: '#1e293b',
  },
});