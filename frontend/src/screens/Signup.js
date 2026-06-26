import { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { REACT_APP_BASE_API_URL } from '@env';
import { validatePassword } from '../utils/passwordValidation';
import globalStyles from '../styles/globalStyles';

const Signup = ({ navigation }) => {
    const [signupData, setSignupData] = useState({ email: '', confirm: '', password: '' });
    const [emailMismatch, setEmailMismatch] = useState(false);
    const [validationError, setValidationError] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [serverMessage, setServerMessage] = useState('');
    const [resendMessage, setResendMessage] = useState('');

    useEffect(() => {
        setEmailMismatch(signupData.email !== signupData.confirm);
    }, [signupData]);

    const onSubmit = async () => {
        if (emailMismatch) return;

        const pwError = validatePassword(signupData.password);
        if (pwError) {
            setValidationError(pwError);
            return;
        }
        setValidationError('');

        try {
            const response = await fetch(`${REACT_APP_BASE_API_URL}/signup`, {
                method: 'POST',
                body: JSON.stringify(signupData),
                headers: { 'Content-Type': 'application/json' },
            });
            const json = await response.json();
            setServerMessage(response.ok ? json.message : json.error);
            if (response.ok) setSubmitted(true);
        } catch (err) {
            setServerMessage('Something went wrong, please try again');
        }
    };

    const resendConfirmation = async () => {
        try {
            const response = await fetch(`${REACT_APP_BASE_API_URL}/signup/resend`, {
                method: 'POST',
                body: JSON.stringify({ email: signupData.email }),
                headers: { 'Content-Type': 'application/json' },
            });
            const json = await response.json();
            setResendMessage(json.message || json.error);
        } catch (err) {
            setResendMessage('Something went wrong, please try again');
        }
    };

    if (submitted) {
        return (
            <View style={globalStyles.container}>
                <Text style={globalStyles.tempText}>{serverMessage}</Text>
                {!!resendMessage && <Text style={globalStyles.tempText}>{resendMessage}</Text>}
                <TouchableOpacity style={globalStyles.button} onPress={resendConfirmation}>
                    <Text style={globalStyles.buttonText}>Resend Confirmation Email</Text>
                </TouchableOpacity>
                <TouchableOpacity style={globalStyles.button} onPress={() => navigation.replace('Login')}>
                    <Text style={globalStyles.buttonText}>Back to Login</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.tempText}>Email address:</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                autoCapitalize="none"
                keyboardType="email-address"
                value={signupData.email}
                onChangeText={(text) => setSignupData({ ...signupData, email: text })}
            />
            <Text style={globalStyles.tempText}>Confirm email:</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Confirm Email"
                placeholderTextColor="#999"
                autoCapitalize="none"
                keyboardType="email-address"
                value={signupData.confirm}
                onChangeText={(text) => setSignupData({ ...signupData, confirm: text })}
            />
            <Text style={globalStyles.tempText}>Password:</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Password"
                placeholderTextColor="#999"
                autoCapitalize="none"
                secureTextEntry
                value={signupData.password}
                onChangeText={(text) => setSignupData({ ...signupData, password: text })}
            />
            {emailMismatch && (
                <Text style={globalStyles.tempText}>Email addresses must match before submitting</Text>
            )}
            {!!validationError && (
                <Text style={globalStyles.tempText}>{validationError}</Text>
            )}
            {!!serverMessage && !submitted && (
                <Text style={globalStyles.tempText}>{serverMessage}</Text>
            )}
            <TouchableOpacity style={globalStyles.button} onPress={onSubmit}>
                <Text style={globalStyles.buttonText}>Create Account</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Signup;
