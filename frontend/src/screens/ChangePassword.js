import { useContext, useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import { REACT_APP_BASE_API_URL } from '@env';
import { validatePassword } from '../utils/passwordValidation';
import globalStyles from '../styles/globalStyles';

const ChangePassword = () => {
    const { apiFetch } = useContext(AuthContext);
    const [formData, setFormData] = useState({ current: '', new: '', confirm: '' });
    const [passwordMismatch, setPasswordMismatch] = useState(false);
    const [validationError, setValidationError] = useState('');
    const [status, setStatus] = useState(null);

    useEffect(() => {
        setPasswordMismatch(formData.new !== formData.confirm);
    }, [formData]);

    const onSubmit = async () => {
        if (passwordMismatch) return;

        const pwError = validatePassword(formData.new);
        if (pwError) {
            setValidationError(pwError);
            return;
        }
        setValidationError('');

        try {
            const response = await apiFetch(`${REACT_APP_BASE_API_URL}/changepassword`, {
                method: 'POST',
                body: JSON.stringify(formData),
                headers: { 'Content-Type': 'application/json' },
            });
            const json = await response.json();
            setStatus(response.ok ? json.status : json.error);
        } catch (err) {
            setStatus('Something went wrong, please try again');
        }
    };

    if (status === 'Password Changed!') {
        return (
            <View style={globalStyles.container}>
                <Text style={globalStyles.tempText}>Password changed successfully!</Text>
            </View>
        );
    }

    return (
        <View style={globalStyles.container}>
            {!!status && <Text style={globalStyles.tempText}>{status}</Text>}

            <Text style={globalStyles.tempText}>Current Password:</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Current Password"
                placeholderTextColor="#999"
                autoCapitalize="none"
                secureTextEntry
                value={formData.current}
                onChangeText={(text) => setFormData({ ...formData, current: text })}
            />
            <Text style={globalStyles.tempText}>New Password:</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="New Password"
                placeholderTextColor="#999"
                autoCapitalize="none"
                secureTextEntry
                value={formData.new}
                onChangeText={(text) => setFormData({ ...formData, new: text })}
            />
            <Text style={globalStyles.tempText}>Confirm New Password:</Text>
            <TextInput
                style={globalStyles.input}
                placeholder="Confirm New Password"
                placeholderTextColor="#999"
                autoCapitalize="none"
                secureTextEntry
                value={formData.confirm}
                onChangeText={(text) => setFormData({ ...formData, confirm: text })}
            />
            {passwordMismatch && (
                <Text style={globalStyles.tempText}>Passwords must match before submitting</Text>
            )}
            {!!validationError && (
                <Text style={globalStyles.tempText}>{validationError}</Text>
            )}
            <TouchableOpacity style={globalStyles.button} onPress={onSubmit}>
                <Text style={globalStyles.buttonText}>Change Password</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ChangePassword;
