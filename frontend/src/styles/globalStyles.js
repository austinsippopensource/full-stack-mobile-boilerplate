import { StyleSheet } from 'react-native';

const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        backgroundColor: '#33374d',
    },
    subcontainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#33374d',
    },
    scrollContainer: {
        flex: 1,
        paddingHorizontal: 24,
        backgroundColor: '#33374d',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 24,
        textAlign: 'center',
        color: '#b0cbe8',
    },
    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    button: {
        backgroundColor: '#4A9EFF',
        paddingVertical: 12,
        borderRadius: 8,
        margin: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '600',
    },
    linkText: {
        color: '#1E90FF',
        textDecorationLine: 'underline',
        margin: 5,
        textAlign: 'center',
    },
    tempText: {
        color: '#fff',
        margin: 5,
        textAlign: 'center',
    },
    label: {
        color: '#A0AABF',
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
        marginTop: 8,
    },
});

export default globalStyles;
