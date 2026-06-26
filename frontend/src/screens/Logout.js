import { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import globalStyles from '../styles/globalStyles';

const Logout = () => {
    const { logout } = useContext(AuthContext);

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.tempText}>Are you sure you want to log out?</Text>
            <TouchableOpacity style={globalStyles.button} onPress={logout}>
                <Text style={globalStyles.buttonText}>Yes, Log Out</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Logout;
