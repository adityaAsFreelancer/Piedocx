import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

// Screens
import WelcomeScreen from '../screens/WelcomeScreen';
import SignupScreen from '../screens/SignupScreen';
import LoginScreen from '../screens/LoginScreen';
import NotificationScreen from '../screens/NotificationScreen';
import DrawerNavigator from './DrawerNavigator';
import EnrollmentScreen from '../screens/EnrollMentScreen';
import PlaylistScreen from '../screens/PlaylistScreen';
import PurchaseScreen from '../screens/PurChaseScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import PDFViewer from '../screens/PDFViewer';
import TestScreen from '../screens/TestScreen';
import ReviewScreen from '../screens/ReviewScreen';
import TestListScreen from '../screens/TestListScreen';
import ResultScreen from '../screens/ResultScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  const auth = useSelector((state) => state?.authStore?.auth);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!auth ? (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Main" component={DrawerNavigator} />
        </>
      )}

      {/* Always Available Screens */}
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen name="Enrollment" component={EnrollmentScreen} />
      <Stack.Screen name="PlayList" component={PlaylistScreen} />
      <Stack.Screen name="PurchasedCourse" component={PurchaseScreen} />
      <Stack.Screen name="changepassword" component={ChangePasswordScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="PDFViewer" component={PDFViewer} />
      <Stack.Screen name="TestListScreen" component={TestListScreen} />
      <Stack.Screen name="TestScreen" component={TestScreen} />
      <Stack.Screen name="ReviewScreen" component={ReviewScreen} />
      <Stack.Screen name="Result" component={ResultScreen} />
      <Stack.Screen name="ForgetPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
    </Stack.Navigator>
  );
}
