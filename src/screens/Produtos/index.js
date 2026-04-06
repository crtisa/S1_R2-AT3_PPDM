import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, AntDesign } from '@expo/vector-icons';
//Biblioteca que permite a navegação entre páginas
import { useNavigation } from '@react-navigation/native';

export default function Produtos() {

    return (
        <SafeAreaView style={styles.container}>

            <Text style={styles.titulo}>Produtos</Text>

            <View style={styles.card}>
                <Text>Mouse Gamer</Text>
                <Text>R$ 100</Text>
                <Text style={styles.pix}>PIX: R$ 90</Text>

                <TouchableOpacity
                    style={styles.botao}
                    onPress={() => Alert.alert("Produto adicionado")}
                >
                    <Text style={styles.botaoTexto}>Adicionar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.card}>
                <Text>Teclado RGB</Text>
                <Text>R$ 200</Text>
                <Text style={styles.pix}>PIX: R$ 180</Text>

                <TouchableOpacity
                    style={styles.botao}
                    onPress={() => Alert.alert("Produto adicionado")}
                >
                    <Text style={styles.botaoTexto}>Adicionar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.card}>
                <Text>Headset</Text>
                <Text>R$ 150</Text>
                <Text style={styles.pix}>PIX: R$ 135</Text>

                <TouchableOpacity
                    style={styles.botao}
                    onPress={() => Alert.alert("Produto adicionado")}
                >
                    <Text style={styles.botaoTexto}>Adicionar</Text>
                </TouchableOpacity>
            </View>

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

