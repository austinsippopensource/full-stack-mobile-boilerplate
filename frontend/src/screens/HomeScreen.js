import { useContext } from 'react';
import { Text, View } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import globalStyles from '../styles/globalStyles';

// Replace this screen with your app's main content
const HomeScreen = () => {
    const { currentUser } = useContext(AuthContext);

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Home</Text>
            <Text style={globalStyles.tempText}>Logged in as: {currentUser?.user}</Text>
        </View>
    );
};

export default HomeScreen;
