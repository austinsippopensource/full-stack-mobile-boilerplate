import { Text, TouchableOpacity, View } from 'react-native';
import globalStyles from '../styles/globalStyles';

const AccountScreen = ({ navigation }) => {
    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Account</Text>
            <TouchableOpacity style={globalStyles.button} onPress={() => navigation.navigate('ChangePassword')}>
                <Text style={globalStyles.buttonText}>Change Password</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[globalStyles.button, { backgroundColor: '#cc3333' }]}
                onPress={() => navigation.navigate('DeleteAccount')}
            >
                <Text style={globalStyles.buttonText}>Delete Account</Text>
            </TouchableOpacity>
        </View>
    );
};

export default AccountScreen;
