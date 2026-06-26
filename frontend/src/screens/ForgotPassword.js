import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { REACT_APP_BASE_API_URL } from '@env';
import globalStyles from '../styles/globalStyles';

const ForgotPassword = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    const onSubmit = async () => {
        try {
            const response = await fetch(`${REACT_APP_BASE_API_URL}/resetpassword`, {
                method: 'POST',
                body: JSON.stringify({ email }),
                headers: { 'Content-Type': 'application/json' },
            });
            const json = await response.json();
            if (response.ok) {
                setMessage(json.message);
            } else {
                setErrorMessage(json.error);
            }
        } catch (err) {
            setErrorMessage('Something went wrong, please try again');
        }
    };

    if (message) {
        return (
            <View style={globalStyles.container}>
                <Text style={globalStyles.tempText}>{message}</Text>
                <TouchableOpacity style={globalStyles.button} onPress={() => navigation.replace('Login')}>
                    <Text style={globalStyles.buttonText}>Back to Login</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={globalStyles.container}>
            {!!errorMessage && <Text style={globalStyles.tempText}>{errorMessage}</Text>}
            <Text style={globalStyles.tempText}>Enter your email to receive a reset link:</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />
            <TouchableOpacity style={globalStyles.button} onPress={onSubmit}>
                <Text style={globalStyles.buttonText}>Send Reset Link</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ForgotPassword;
