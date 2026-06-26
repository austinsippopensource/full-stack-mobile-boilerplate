import { useContext, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import globalStyles from '../styles/globalStyles';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loginError } = useContext(AuthContext);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill out all fields');
            return;
        }
        login(email, password);
    };

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Welcome!</Text>

            <TextInput
                style={globalStyles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={globalStyles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                autoCapitalize="none"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            {!!loginError && <Text style={globalStyles.tempText}>{loginError}</Text>}

            <TouchableOpacity style={globalStyles.button} onPress={handleLogin}>
                <Text style={globalStyles.buttonText}>Log In</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text style={globalStyles.linkText}>Don't have an account? Sign up!</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                <Text style={globalStyles.linkText}>Forgot Password</Text>
            </TouchableOpacity>
        </View>
    );
};

export default LoginScreen;
