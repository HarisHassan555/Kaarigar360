import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { AuthNavigator } from './AuthNavigator';
import { UserRole } from '../types/auth';

// Import your stack navigators here
// import AuthNavigator from './AuthNavigator';
// import EmployerNavigator from './EmployerNavigator';
// import WorkerNavigator from './WorkerNavigator';
// import AdminNavigator from './AdminNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const Navigation = () => {
  // Add authentication state check here
  const isAuthenticated = false;
  const userRole: UserRole = 'employer'; // This will come from your auth state

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            {userRole === 'employer' && (
              <Stack.Screen
                name="EmployerMain"
                component={() => <></>} // Replace with EmployerNavigator
              />
            )}
            {userRole === 'worker' && (
              <Stack.Screen
                name="WorkerMain"
                component={() => <></>} // Replace with WorkerNavigator
              />
            )}
            {userRole === 'admin' && (
              <Stack.Screen
                name="AdminMain"
                component={() => <></>} // Replace with AdminNavigator
              />
            )}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}; 