import React, { useState } from 'react';
import {
  View,
  Text,
  Alert,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import axios from 'axios'
import {BASE_URL} from '../utils/Services'
import { yupResolver } from '@hookform/resolvers/yup';
import RNPickerSelect from 'react-native-picker-select';
import * as yup from 'yup';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

// Validation Schema
const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(2).max(50),
  mobile: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Mobile must be 10 digits')
    .required('Mobile number is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  college: yup.string().required('College is required'),
  applyFor: yup.string().required('Please select what you are applying for'),
  course: yup.string().required('Course is required'),
  year: yup.string().required('Year is required'),
  mode: yup.string().required('Mode is required'),
  session: yup.string().required('Session is required'),
});

export default function EnrollmentScreen({ route }) {
  const { selectedService } = route.params || {};
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      college: '',
      applyFor: selectedService || '',
      course: '',
      year: '',
      mode: '',
      session: '2025',
    },
  });

  const onSubmit = async (data) => {
  try {
    setSubmitting(true);

    const response = await axios.post(`${BASE_URL}/student-enrollment`, data);

    if (response.status === 200 || response.status === 201) {
      Alert.alert('Success', 'Enrollment submitted successfully!', [
        { text: 'OK', onPress: () => reset() }
      ]);
    } else {
      Alert.alert('Failed', 'Unexpected response from the server.');
    }
  } catch (error) {
    console.error('Enrollment Error:', error?.response?.data || error.message);
    Alert.alert('Error', error?.response?.data?.message || 'Something went wrong!');
  } finally {
    setSubmitting(false);
  }
};


  return (
    <LinearGradient colors={['#dbeafe', '#60a5fa']} style={styles.gradient}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <BlurView intensity={50} tint="light" style={styles.formContainer}>
            <Text style={styles.title}>Student Enrollment</Text>
            <Text style={styles.subtitle}>Fill out the form to complete your enrollment</Text>

            <FormInput 
              name="name" 
              control={control} 
              placeholder="Enter Your Full Name" 
              icon="person" 
              error={errors.name} 
            />

            <FormInput 
              name="mobile" 
              control={control} 
              placeholder="Enter Your Mobile Number" 
              icon="phone" 
              keyboardType="phone-pad" 
              maxLength={10}
              error={errors.mobile} 
            />

            <FormInput 
              name="email" 
              control={control} 
              placeholder="Enter Your Email Address" 
              icon="email" 
              keyboardType="email-address" 
              error={errors.email} 
            />

            <FormInput 
              name="college" 
              control={control} 
              placeholder="Enter Your College Name" 
              icon="school" 
              error={errors.college} 
            />

            <FormDropdown 
              name="applyFor" 
              control={control} 
              items={applyForItems} 
              placeholder="Select Application Type" 
              icon="briefcase" 
              error={errors.applyFor} 
            />

            <FormInput 
              name="course" 
              control={control} 
              placeholder="Enter Your Course Name" 
              icon="menu-book" 
              error={errors.course} 
            />

            <FormDropdown 
              name="year" 
              control={control} 
              items={yearItems} 
              placeholder="Select Academic Year" 
              icon="calendar-today" 
              error={errors.year} 
            />

            <FormDropdown 
              name="mode" 
              control={control} 
              items={modeItems} 
              placeholder="Select Mode of Study" 
              icon="desktop-mac" 
              error={errors.mode} 
            />

            <FormDropdown 
              name="session" 
              control={control} 
              items={sessionItems} 
              placeholder="Select Session" 
              icon="access-time" 
              error={errors.session} 
            />

            <TouchableOpacity 
              style={[styles.button, submitting && styles.disabledButton]} 
              onPress={handleSubmit(onSubmit)}
              disabled={submitting}
            >
              <Text style={styles.buttonText}>
                {submitting ? 'Submitting...' : 'Complete Enrollment'}
              </Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                By submitting this form, you agree to our terms and conditions
              </Text>
            </View>
          </BlurView>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

// Dropdown Items
const applyForItems = [
  { label: 'Summer Training', value: 'Summer Training' },
  { label: 'Winter Training', value: 'Winter Training' },
  { label: 'Apprenticeship Training', value: 'Apprenticeship Training' },
  { label: 'Industrial Training', value: 'Industrial Training' },
];

const yearItems = [
  { label: '1st Year', value: '1st Year' },
  { label: '2nd Year', value: '2nd Year' },
  { label: '3rd Year', value: '3rd Year' },
  { label: 'Final Year', value: 'Final Year' },
];

const modeItems = [
  { label: 'Online', value: 'Online' },
  { label: 'Offline', value: 'Offline' },
];

const sessionItems = [
  { label: '2024-25', value: '2024-25' },
  { label: '2025-26', value: '2025-26' },
  { label: '2026-27', value: '2026-27' },
];

// Form Input Component
const FormInput = ({ name, control, placeholder, icon, error, ...rest }) => (
  <View style={styles.inputWrapper}>
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChange}
          style={styles.input}
          placeholderTextColor="#666"
          {...rest}
        />
      )}
    />
    <View style={styles.iconWrapper}>
      <Icon name={icon} size={22} style={styles.icon} />
      <View style={styles.verticalLine} />
    </View>
    {error && <Text style={styles.errorText}>{error.message}</Text>}
  </View>
);

// Form Dropdown Component
const FormDropdown = ({ name, control, items, placeholder, icon, error }) => (
  <View style={styles.inputWrapper}>
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <View style={styles.dropdownContainer}>
          <Icon name={icon} size={22} color="#444" style={styles.dropdownIcon} />
          <View style={styles.dropdownLine} />
          <RNPickerSelect
            placeholder={{ label: placeholder, value: '', color: '#666' }}
            value={value}
            onValueChange={onChange}
            items={items}
            useNativeAndroidPickerStyle={false}
            style={{
              inputAndroid: styles.dropdownInput,
              inputIOS: styles.dropdownInput,
              placeholder: { color: '#666' },
            }}
          />
        </View>
      )}
    />
    {error && <Text style={styles.errorText}>{error.message}</Text>}
  </View>
);

// Styles
const styles = StyleSheet.create({
  gradient: { flex: 1 },
  keyboardAvoidingView: { flex: 1 },
  container: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 80,
  },
  formContainer: {
    width: '90%',
    maxWidth: 420,
    borderRadius: 15,
    padding: 20,
    paddingTop: 40,
    marginTop: 10,
    overflow: 'hidden',
    borderColor: '#60a5fa',
    borderWidth: 0.7,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1e3a8a',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.8,
  },
  inputWrapper: {
    marginBottom: 12,
    position: 'relative',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 5,
    paddingVertical: 12,
    paddingHorizontal: 50,
    fontSize: 15,
    color: '#000',
    borderWidth: 1,
    borderColor: '#60a5fa',
  },
  icon: { color: '#444' },
  iconWrapper: {
    position: 'absolute',
    left: 12,
    top: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  verticalLine: {
    width: 1,
    height: 24,
    backgroundColor: '#ccc',
    marginLeft: 8,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 6,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 6,
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
  footer: {
    marginTop: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 18,
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 5,
    paddingLeft: 48,
    paddingRight: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 0,
    borderWidth: 1,
    borderColor: '#60a5fa',
    minHeight: 48,
  },
  dropdownInput: {
    flex: 1,
    fontSize: 15,
    color: '#000',
    paddingVertical: Platform.OS === 'android' ? 10 : 12,
    height: Platform.OS === 'android' ? 48 : undefined,
    justifyContent: 'center',
  },
  dropdownIcon: {
    position: 'absolute',
    left: 12,
    top: Platform.OS === 'ios' ? 14 : 10,
    zIndex: 1,
  },
  dropdownLine: {
    position: 'absolute',
    left: 38,
    top: 12,
    height: 24,
    width: 1,
    backgroundColor: '#ccc',
  },
});
