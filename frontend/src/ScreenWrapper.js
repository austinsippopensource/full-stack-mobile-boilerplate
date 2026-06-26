import { View } from 'react-native';
import { AuthProvider } from './contexts/AuthContext';
import globalStyles from './styles/globalStyles';

const ScreenWrapper = ({ children }) => {
    return (
        <AuthProvider>
            <View style={globalStyles.subcontainer}>
                {children}
            </View>
        </AuthProvider>
    );
};

export default ScreenWrapper;
