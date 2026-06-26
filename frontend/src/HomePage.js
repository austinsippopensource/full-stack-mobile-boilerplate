import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NavbarTabs from './navigation/NavbarTabs';

const Stack = createNativeStackNavigator();

export default function HomePage() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="NavbarTabs"
                component={NavbarTabs}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
}
