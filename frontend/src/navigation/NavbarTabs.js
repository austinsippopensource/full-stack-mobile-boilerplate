import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/HomeScreen';
import AccountNavigator from './AccountNavigator';
import Logout from '../screens/Logout';

const Tab = createBottomTabNavigator();

const NavbarTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    switch (route.name) {
                        case 'Home':
                            iconName = focused ? 'home' : 'home-outline';
                            break;
                        case 'Account':
                            iconName = focused ? 'settings' : 'settings-outline';
                            break;
                        case 'Logout':
                            iconName = focused ? 'log-out' : 'log-out-outline';
                            break;
                        default:
                            iconName = 'ellipse';
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#4A9EFF',
                tabBarInactiveTintColor: 'gray',
                tabBarStyle: { paddingBottom: 5, height: 60 },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Account" component={AccountNavigator} />
            <Tab.Screen name="Logout" component={Logout} />
        </Tab.Navigator>
    );
};

export default NavbarTabs;
