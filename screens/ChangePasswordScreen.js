import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { useSelector } from 'react-redux';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import LottieView from 'lottie-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';
import { BASE_URL } from '../utils/Services';

const { width } = Dimensions.get('window');

const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;

const schema = yup.object().shape({
  oldPassword: yup.string().required('Old password is required'),
  newPassword: yup
    .string()
    .matches(passwordRegex, 'Min 8 chars, incl. letter, number & special char')
    .required('New password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword')], 'Passwords must match')
    .required('Please confirm your new password'),
});

export default function ChangePasswordScreen() {
  const navigation = useNavigation();
  const student = useSelector((state) => state?.authStore?.auth);
  const userid = student?.data?.id;

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [strength, setStrength] = useState('');
  const animationRef = useRef();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const evaluateStrength = (value) => {
    if (!value) return setStrength('');
    if (value.length < 6) return setStrength('Weak');
    if (
      value.match(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/)
    )
      return setStrength('Strong');
    return setStrength('Medium');
  };


  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/student-changepssword?userid=${userid}`,
        data
      );
      if (response.data.success) {
        setSuccess(true);
        animationRef.current?.play();
        setTimeout(() => {
          setSuccess(false);
          navigation.goBack();
        }, 2000);
      } else {
        alert(response.data.message || 'Password update failed!');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating password.');
    }
    reset();
  };

  const PasswordInput = ({ name, placeholder, icon, visible, setVisible }) => (
    <>
      <View style={styles.inputWrapper}>
        <Icon name={icon} size={20} color="#3b82f6" style={styles.leftIcon} />
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder={placeholder}
              value={value}
              onChangeText={onChange}
              secureTextEntry={!visible}
              style={styles.input}
              placeholderTextColor="#888"
            />
          )}
        />
        <TouchableOpacity onPress={() => setVisible(!visible)}>
          <Icon name={visible ? 'eye-off' : 'eye'} size={18} color="#555" />
        </TouchableOpacity>
      </View>
      {errors[name] && <Text style={styles.errorText}>{errors[name]?.message}</Text>}
    </>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <LinearGradient colors={['#3b82f6', '#1e40af']} style={styles.header}>
            <TouchableOpacity style={styles.backIcon} onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Change Password</Text>
          </LinearGradient>

          <View style={styles.card}>
            <PasswordInput
              name="oldPassword"
              placeholder="Old Password"
              icon="lock-closed-outline"
              visible={showOld}
              setVisible={setShowOld}
            />
            <PasswordInput
              name="newPassword"
              placeholder="New Password"
              icon="lock-open-outline"
              visible={showNew}
              setVisible={setShowNew}
            />

            {strength ? (
              <View style={styles.strengthContainer}>
                <View style={[styles.strengthBar, { backgroundColor: getStrengthColor() }]} />
                <Text style={[styles.strengthLabel, { color: getStrengthColor() }]}>
                  {strength}
                </Text>
              </View>
            ) : null}

            <PasswordInput
              name="confirmPassword"
              placeholder="Confirm Password"
              icon="shield-checkmark-outline"
              visible={showConfirm}
              setVisible={setShowConfirm}
            />

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit(onSubmit)}>
              <Text style={styles.submitText}>Save Changes</Text>
            </TouchableOpacity>
          </View>

          <Modal visible={success} transparent animationType="fade">
            <View style={styles.modalOverlay}>
              <View style={styles.successBox}>
                <LottieView
                  ref={animationRef}
                  source={require('../assets/success.json')}
                  autoPlay
                  loop={false}
                  style={{ width: 140, height: 140 }}
                />
                <Text style={styles.successText}>Password Changed Successfully!</Text>
              </View>
            </View>
          </Modal>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' },
  header: {
    height: 170,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 25,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  backIcon: {
    position: 'absolute',
    top: 50,
    left: 20,
  },
  card: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 18,
    elevation: 5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#3b82f6',
    borderWidth: 1.2,
    borderRadius: 10,
    marginBottom: 12,
    paddingHorizontal: 10,
    backgroundColor: '#f0f9ff',
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 15,
    color: '#000',
  },
  leftIcon: {
    marginRight: 8,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 12,
    marginBottom: 6,
    marginLeft: 2,
  },
  strengthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  strengthBar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 10,
  },
  strengthLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  submitBtn: {
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 10,
  },
  successText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#22c55e',
  },
});
