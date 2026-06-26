import { useContext } from 'react';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from './contexts/AuthContext';
import LoginScreen from './screens/LoginScreen';
import Signup from './screens/Signup';
import ForgotPassword from './screens/ForgotPassword';
import HomePage from './HomePage';

const Stack = createNativeStackNavigator();

export default function MainPage() {
    const { currentUser } = useContext(AuthContext);

    return (
        <View style={{ flex: 1 }}>
            {!currentUser ? (
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Signup" component={Signup} />
                    <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
                </Stack.Navigator>
            ) : (
                <HomePage />
            )}
        </View>
    );
}
