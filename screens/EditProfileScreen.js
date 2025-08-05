import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
  Image,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import { BASE_URL } from '../utils/Services';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const profileSchema = yup.object().shape({
  name: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup
    .string()
    .matches(/^\d{10}$/, 'Phone must be 10 digits')
    .required('Phone number is required'),
  photo: yup.string().required('Profile photo is required'),
});

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const [photoUri, setPhotoUri] = useState('');

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      photo: '',
    },
    resolver: yupResolver(profileSchema),
  });

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Denied', 'Please allow media access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      const uri = result.assets?.[0]?.uri;
      setPhotoUri(uri);
      setValue('photo', uri, { shouldValidate: true });
    }
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('phone', data.phone);

      const fileName = data.photo.split('/').pop();
      formData.append('photo', {
        uri: data.photo,
        name: fileName,
        type: 'image/jpeg',
      });

      const response = await axios.post(`${BASE_URL}/student-updateProfile`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        Alert.alert('Success', 'Profile updated successfully!');
        navigation.goBack();
      } else {
        Alert.alert('Error', response.data.message || 'Something went wrong');
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          <StatusBar backgroundColor="#3b82f6" barStyle="light-content" />

          {/* Header */}
          <LinearGradient colors={['#3b82f6', '#1e40af']} style={styles.header}>
            <TouchableOpacity style={styles.backIcon} onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Edit Profile</Text>
          </LinearGradient>

          {/* Card */}
          <View style={styles.card}>
            {/* Profile Photo */}
            <TouchableOpacity onPress={pickImage} style={styles.photoContainer}>
              {photoUri ? (
                <Image source={{ uri: photoUri }} style={styles.photo} />
              ) : (
                <View style={styles.placeholder}>
                  <Icon name="camera" size={30} color="#888" />
                  <Text style={styles.placeholderText}>Upload Photo</Text>
                </View>
              )}
            </TouchableOpacity>
            {errors.photo && <Text style={styles.error}>{errors.photo.message}</Text>}

            {/* Name */}
            <View style={styles.inputWrapper}>
              <Icon name="person" size={20} color="#3b82f6" style={styles.leftIcon} />
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Full Name"
                    value={value}
                    onChangeText={onChange}
                    style={styles.input}
                    placeholderTextColor="#888"
                  />
                )}
              />
            </View>
            {errors.name && <Text style={styles.error}>{errors.name.message}</Text>}

            {/* Email */}
            <View style={styles.inputWrapper}>
              <Icon name="mail" size={20} color="#3b82f6" style={styles.leftIcon} />
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Email"
                    value={value}
                    keyboardType="email-address"
                    onChangeText={onChange}
                    style={styles.input}
                    placeholderTextColor="#888"
                    autoCapitalize="none"
                  />
                )}
              />
            </View>
            {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}

            {/* Phone */}
            <View style={styles.inputWrapper}>
              <Icon name="call" size={20} color="#3b82f6" style={styles.leftIcon} />
              <Controller
                control={control}
                name="phone"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder="Phone Number"
                    value={value}
                    keyboardType="phone-pad"
                    onChangeText={onChange}
                    style={styles.input}
                    placeholderTextColor="#888"
                  />
                )}
              />
            </View>
            {errors.phone && <Text style={styles.error}>{errors.phone.message}</Text>}

            {/* Submit Button */}
            <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
              <Text style={styles.buttonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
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
  error: {
    color: '#dc2626',
    fontSize: 12,
    marginBottom: 6,
    marginLeft: 2,
  },
  button: {
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  photoContainer: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  photo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: '#1e3c72',
  },
  placeholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 10,
    color: '#555',
    marginTop: 4,
  },
});
