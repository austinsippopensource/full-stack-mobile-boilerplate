import { useContext, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';
import { REACT_APP_BASE_API_URL } from '@env';
import globalStyles from '../styles/globalStyles';

const DeleteAccountScreen = () => {
    const { apiFetch, logout } = useContext(AuthContext);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleDelete = () => {
        Alert.alert(
            'Delete Account',
            'This permanently deletes your account and all your data. This cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: confirmDelete },
            ]
        );
    };

    const confirmDelete = async () => {
        if (!password) {
            setError('Please enter your password to confirm');
            return;
        }

        try {
            const response = await apiFetch(`${REACT_APP_BASE_API_URL}/account`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            const json = await response.json();

            if (response.ok) {
                await logout();
            } else {
                setError(json.error || 'Something went wrong, please try again');
            }
        } catch (err) {
            setError('Something went wrong, please try again');
        }
    };

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>Delete Account</Text>
            <Text style={globalStyles.tempText}>
                Enter your password to permanently delete your account and all associated data.
            </Text>

            <TextInput
                style={globalStyles.input}
                placeholder="Current Password"
                placeholderTextColor="#999"
                autoCapitalize="none"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            {!!error && <Text style={globalStyles.tempText}>{error}</Text>}

            <TouchableOpacity
                style={[globalStyles.button, { backgroundColor: '#cc3333' }]}
                onPress={handleDelete}
            >
                <Text style={globalStyles.buttonText}>Delete My Account</Text>
            </TouchableOpacity>
        </View>
    );
};

export default DeleteAccountScreen;
