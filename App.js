import { Provider } from 'react-redux';
import { LogBox } from 'react-native';
import { store, persistor } from './redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './navigation/StackNavigator';
import { navigationRef } from './navigation/NavigationService';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  LogBox.ignoreLogs(['useInsertionEffect']);
  ErrorUtils.setGlobalHandler((error, isFatal) => {
    console.log('Global Error:', error);
  });
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <NavigationContainer ref={navigationRef}>
            <StackNavigator />
          </NavigationContainer>
        </PersistGate>
      </Provider>
    </GestureHandlerRootView>
  );
}
