import React, { useState } from 'react';
import RNPickerSelect from 'react-native-picker-select';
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
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { BASE_URL } from '../utils/Services';
import axios from 'axios';

const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(2).max(15),
  college: yup.string().required('College is required'),
  course: yup.string().required('Course is required'),
  year: yup.string().required('Year is required'),
  mobile: yup
    .string()
    .required('Mobile number is required')
    .matches(/^[0-9]{10}$/, 'Enter a valid 10-digit mobile number'),
  email: yup.string().required('Email is required').email('Enter a valid email'),
  gender: yup.string().required('Gender is required'),
  password: yup.string().required('Password is required').min(6),
});

export default function SignupScreen({ navigation }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(`${BASE_URL}/student-register`, data);
      if (response.data.success) {
        Alert.alert(
          'Registration Successful',
          response.data.message || 'You have been registered successfully!',
          [{ text: 'OK', onPress: () => navigation.replace('Login') }],
          { cancelable: false }
        );
      } else {
        Alert.alert('Registration Failed', response.data.message || 'Please try again.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Something went wrong. Please try again later.'
      );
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
            <Text style={styles.title}>Create a New Account</Text>

            <FormInput name="name" control={control} placeholder="Enter Your Name" icon="person" error={errors.name} />
            <FormInput name="college" control={control} placeholder="Enter Your College Name" icon="school" error={errors.college} />
            <FormInput name="email" control={control} placeholder="Enter Your Email Id" icon="email" keyboardType="email-address" error={errors.email} />
            <FormInput name="password" control={control} placeholder="Enter Your Password" icon="lock" secureTextEntry error={errors.password} />
            <FormInput name="mobile" control={control} placeholder="Enter Your Mobile No." icon="phone" keyboardType="phone-pad" maxLength={10} error={errors.mobile} />
            <FormDropdown name="course" control={control} items={courseItems} placeholder="Select Course Branch" icon="menu-book" error={errors.course} />
            <FormDropdown name="year" control={control} items={yearItems} placeholder="Select Year" icon="calendar-today" error={errors.year} />

            <Text style={styles.label}>Gender</Text>
            <Controller
              control={control}
              name="gender"
              render={({ field: { onChange, value } }) => (
                <View style={styles.genderContainer}>
                  {['Male', 'Female', 'Other'].map((g) => (
                    <TouchableOpacity key={g} style={styles.radioOption} onPress={() => onChange(g)}>
                      <View style={styles.outerCircle}>{value === g && <View style={styles.innerCircle} />}</View>
                      <Text style={styles.radioLabel}>{g}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            />
            {errors.gender && <Text style={styles.errorText}>{errors.gender.message}</Text>}

            <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Already have an account? Login</Text>
            </TouchableOpacity>
          </BlurView>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

// Course & Year Items
const courseItems = [
  { label: 'B.Tech(C.S)', value: 'B.Tech(C.S)' },
  { label: 'B.Tech(I.T)', value: 'B.Tech(I.T)' },
  { label: 'Diploma(C.S)', value: 'Diploma(C.S)' },
  { label: 'Diploma(I.T)', value: 'Diploma(I.T)' },
  { label: 'BCA', value: 'BCA' },
  { label: 'MCA', value: 'MCA' },
];

const yearItems = [
  { label: '1st Year', value: '1' },
  { label: '2nd Year', value: '2' },
  { label: '3rd Year', value: '3' },
  { label: 'PassOut', value: 'passout' },
];

// Input
const FormInput = ({ name, control, placeholder, icon, error, ...rest }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = name === 'password';

  return (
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
            secureTextEntry={isPassword && !showPassword}
            {...rest}
          />
        )}
      />
      <View style={styles.iconWrapper}>
        <Icon name={icon} size={22} style={styles.icon} />
        <View style={styles.verticalLine} />
      </View>

      {isPassword && (
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={styles.eyeIconWrapper}
        >
          <Icon
            name={showPassword ? 'visibility-off' : 'visibility'}
            size={22}
            color="#444"
          />
        </TouchableOpacity>
      )}

      {error && <Text style={styles.errorText}>{error.message}</Text>}
    </View>
  );
};

// Dropdown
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
    paddingTop: 100,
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
    marginBottom: 20,
    color: '#1e3a8a',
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
  eyeIconWrapper: {
    position: 'absolute',
    right: 12,
    top: 12,
    padding: 4,
  },
  label: {
    fontSize: 14,
    color: '#1e293b',
    marginBottom: 6,
    marginLeft: 6,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  outerCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#60a5fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  innerCircle: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#2563eb',
  },
  radioLabel: {
    fontSize: 14,
    color: '#1e293b',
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
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
  link: {
    marginTop: 16,
    fontSize: 14,
    textAlign: 'center',
    color: '#1e293b',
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
