import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, AntDesign } from '@expo/vector-icons';

export default function Contato() {

    return (
        <SafeAreaView style={styles.container}>

            <Text style={styles.titulo}>Produtos</Text>
           <Text> Telefone:(19) 963182375</Text>
           <Text> WhatsApp: (19) 997856104</Text>
           <Text> Endereço: Rua Professor Vicente Ferreira Bueno, Sumaré-SP</Text>
           <Text> Email: vanessa3@gmail.com</Text>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },

    logo: {
        width: 120,
        height: 120,
        marginBottom: 20
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 10
    },
    descricao: {
        textAlign: 'center',
        marginBottom: 20
    },
    botao: {
        flexDirection: 'row',
        backgroundColor: '#6a5acd',
        padding: 12,
        borderRadius: 8,
        marginTop: 10
    },
    botaoTexto: {
        color: '#fff',
        marginLeft: 8
    }
});

