import { useFonts } from 'expo-font';

export default () =>
  useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
    'Poppins-italic': require('../assets/fonts/Poppins-Italic.ttf'),
  });
