import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Image, Alert, ScrollView, KeyboardAvoidingView, Platform, Dimensions
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import axios from 'axios';
import { BASE_URL } from '../utils/Services';

const { width, height } = Dimensions.get('window');
const scale = size => (width / 555) * size;
const vertical = size => (height / 867) * size;

const schema = yup.object().shape({
  otp: yup.string().required('OTP is required').min(4).max(6),
  password: yup.string().required('New password is required').min(6),
  confirmPassword: yup.string().required('Please confirm your password')
    .oneOf([yup.ref('password'), null], 'Passwords must match'),
});

export default function ResetPasswordScreen({ navigation, route }) {
  const email = route?.params?.email;
  const [isLoading, setIsLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const res = await axios.post(`${BASE_URL}/verify-otp`, {
        email, ...data
      });
      if (res.data.success) {
        Alert.alert("Success", res.data.message || "Password reset successful", [
          { text: "OK", onPress: () => navigation.navigate('Login') }
        ]);
      } else {
        Alert.alert("Error", res.data.message || "Failed to reset password");
      }
    } catch (error) {
      Alert.alert("Error", error?.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const resendOTP = async () => {
    if (!email) return Alert.alert("Error", "Email missing");
    setResendLoading(true);
    try {
      const res = await axios.post(`${BASE_URL}/send-otp`, { email });
      Alert.alert("OTP Sent", res.data.message || "Check your email");
    } catch (error) {
      Alert.alert("Error", error?.response?.data?.message || "Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  const FormInput = ({ name, placeholder, icon, secureTextEntry, rightIcon, onRightIconPress, error, ...rest }) => (
    <View style={styles.inputWrapper}>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <View style={styles.inputContainer}>
            <Icon name={icon} size={scale(18)} style={styles.icon} />
            <TextInput
              value={value}
              onChangeText={onChange}
              placeholder={placeholder}
              placeholderTextColor="#666"
              style={styles.input}
              secureTextEntry={secureTextEntry}
              {...rest}
            />
            {rightIcon && (
              <TouchableOpacity onPress={onRightIconPress} style={styles.eyeIcon}>
                <Icon name={rightIcon} size={scale(18)} color="#666" />
              </TouchableOpacity>
            )}
          </View>
        )}
      />
      {error && <Text style={styles.error}>{error.message}</Text>}
    </View>
  );

  return (
    <LinearGradient colors={['#dbeafe', '#60a5fa']} style={styles.gradient}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboard}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <BlurView intensity={50} tint="light" style={styles.form}>
            <Image source={require('../assets/images/user.png')} style={styles.logo} />
            <Text style={styles.title}>Reset Password</Text>

            <FormInput name="otp" control={control} placeholder="Enter OTP" icon="security" keyboardType="numeric" error={errors.otp} />
            <TouchableOpacity disabled={resendLoading} onPress={resendOTP} style={styles.resend}>
              <Text style={styles.resendText}>{resendLoading ? 'Resending...' : 'Resend OTP'}</Text>
            </TouchableOpacity>

            <FormInput
              name="password"
              control={control}
              placeholder="New Password"
              icon="lock"
              secureTextEntry={!showPassword}
              rightIcon={showPassword ? "visibility" : "visibility-off"}
              onRightIconPress={() => setShowPassword(!showPassword)}
              error={errors.password}
            />

            <FormInput
              name="confirmPassword"
              control={control}
              placeholder="Confirm Password"
              icon="lock"
              secureTextEntry={!showConfirmPassword}
              rightIcon={showConfirmPassword ? "visibility" : "visibility-off"}
              onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}
              error={errors.confirmPassword}
            />

            <TouchableOpacity onPress={handleSubmit(onSubmit)} disabled={isLoading} style={[styles.button, isLoading && styles.disabled]}>
              <Text style={styles.buttonText}>{isLoading ? 'RESETTING...' : 'RESET PASSWORD'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('ForgetPassword')}>
              <Text style={styles.link}>Back to Email Entry</Text>
            </TouchableOpacity>
          </BlurView>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  keyboard: { flex: 1 },
  container: {
    padding: scale(6),
    flexGrow: 1,
    justifyContent: 'center'

  },
  form: {
    padding: scale(16),
    borderRadius: scale(10),
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderWidth: 0.8,
    borderColor: '#60a5fa',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 360
  },
  logo: {
    width: scale(50),
    height: scale(50),
    alignSelf: 'center',
    marginBottom: scale(10),
    borderRadius: 100
  },
  title: {
    fontSize: scale(18),
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: scale(14),
    color: '#1e3a8a'
  },
  inputWrapper: { marginBottom: scale(10) },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#60a5fa',
    borderWidth: 1,
    borderRadius: scale(8),
    paddingHorizontal: scale(10),
    backgroundColor: 'rgba(255,255,255,0.6)',
    minHeight: vertical(42)
  },
  input: {
    flex: 1,
    paddingVertical: Platform.OS === 'ios' ? vertical(8) : vertical(6),
    fontSize: scale(14),
    color: '#000'
  },
  icon: { marginRight: scale(8), color: '#444' },
  eyeIcon: { paddingHorizontal: scale(6) },
  resend: {
    alignItems: 'flex-end',
    marginBottom: scale(12)
  },
  resendText: {
    color: '#2563eb',
    fontSize: scale(13),
    textDecorationLine: 'underline'
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: vertical(10),
    borderRadius: scale(8),
    marginTop: scale(8)
  },
  disabled: {
    backgroundColor: '#94a3b8'
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: scale(15),
    fontWeight: '600'
  },
  link: {
    textAlign: 'center',
    fontSize: scale(13),
    color: '#1e293b',
    marginTop: scale(12)
  },
  error: {
    color: '#dc2626',
    fontSize: scale(11),
    marginTop: scale(4),
    marginLeft: scale(4)
  }
});
