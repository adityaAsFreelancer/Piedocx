import Icon from 'react-native-vector-icons/Ionicons';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';

const feedbackOptions = ['Excellent', 'Good', 'Medium', 'Poor'];
const courseOptions = ['Summer Training', 'Winter Training', 'Apprenticeship', 'Industrial Training'];

const schema = yup.object().shape({
  token: yup.string().required('Token code is required'),
  name: yup.string().required('Name is required'),
  college: yup.string().required('College is required'),
  whatsapp: yup
    .string()
    .required('Whatsapp number is required')
    .matches(/^[0-9]+$/, 'Only digits allowed'),
  email: yup.string().email('Invalid email').required('Email is required'),
  feedback: yup.string().required('Select feedback'),
  courseType: yup.string().required('Select course type'),
});

export default function CertificateFormScreen() {
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema), 
  });

  const onSubmit = (data) => {
    Alert.alert('Success', 'Form submitted successfully!');
  };

  const inputFields = [
    { label: 'Token Code', name: 'token', icon: 'key-outline' },
    { label: 'Name', name: 'name', icon: 'person-outline' },
    { label: 'College', name: 'college', icon: 'school-outline' },
    { label: 'Whatsapp Number', name: 'whatsapp', icon: 'logo-whatsapp', keyboard: 'numeric' },
    { label: 'Email ID', name: 'email', icon: 'mail-outline', keyboard: 'email-address' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#60a5fa" barStyle="light-content" />

      <LinearGradient colors={["#2563eb", "#1e3a8a"]} style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backArrow}>
            <Icon name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Certificate Form</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.formCard}>
          {inputFields.map(({ label, name, icon, keyboard }) => (
            <View key={name} style={styles.inputBox}>
              <Text style={styles.label}>{label}</Text>
              <View style={styles.inputWrapper}>
                <Icon name={icon} size={20} color="#2563eb" style={styles.icon} />
                <Controller
                  control={control}
                  name={name}
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      placeholder={`Enter ${label}`}
                      style={styles.input}
                      value={value}
                      onChangeText={onChange}
                      keyboardType={keyboard || 'default'}
                      placeholderTextColor="#94a3b8"
                    />
                  )}
                />
              </View>
              {errors[name] && <Text style={styles.errorText}>{errors[name].message}</Text>}
            </View>
          ))}

          <Text style={styles.label}>Event Feedback</Text>
          <Controller
            control={control}
            name="feedback"
            render={({ field: { onChange, value } }) => (
              <View style={styles.optionsRow}>
                {feedbackOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.radioOption, value === opt && styles.radioSelected]}
                    onPress={() => onChange(opt)}
                  >
                    <Text style={[styles.radioText, value === opt && styles.radioTextSelected]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          />
          {errors.feedback && <Text style={styles.errorText}>{errors.feedback.message}</Text>}

          <Text style={styles.label}>Interested Course</Text>
          <Controller
            control={control}
            name="courseType"
            render={({ field: { onChange, value } }) => (
              <View style={styles.optionsRow}>
                {courseOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.radioOption, value === opt && styles.radioSelected]}
                    onPress={() => onChange(opt)}
                  >
                    <Text style={[styles.radioText, value === opt && styles.radioTextSelected]}>
                      {opt}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          />
          {errors.courseType && <Text style={styles.errorText}>{errors.courseType.message}</Text>}

          <View style={styles.buttonGroup}>
            <TouchableOpacity onPress={handleSubmit(onSubmit)} style={{ flex: 1 }}>
              <LinearGradient colors={["#2563eb", "#1e40af"]} style={styles.submitButton}>
                <Text style={styles.buttonText}>Submit</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => reset()} style={{ flex: 1 }}>
              <View style={[styles.submitButton, { backgroundColor: '#e2e8f0' }]}>
                <Text style={[styles.buttonText, { color: '#1e293b' }]}>Reset</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    paddingVertical: 25,
    paddingHorizontal: 20,
    paddingTop: 50,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backArrow: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  scroll: {
    paddingBottom: 30,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  inputBox: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    color: '#1e293b',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: '#0f172a',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 11,
    marginTop: 3,
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
    marginTop: 6,
  },
  radioOption: {
    backgroundColor: '#e2e8f0',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 18,
  },
  radioSelected: {
    backgroundColor: '#2563eb',
  },
  radioText: {
    fontSize: 12,
    color: '#1e293b',
  },
  radioTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  submitButton: {
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
});
