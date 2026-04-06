import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, AntDesign } from '@expo/vector-icons';
//Biblioteca que permite a navegação entre páginas
import { useNavigation } from '@react-navigation/native';

export default function Home() {
    const navigation = useNavigation();
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style='auto' />
            <Text> Trabalhando com icons</Text>

            <FontAwesome name='home' size={32} color='purple' ></FontAwesome>

            <AntDesign.Button name='home'></AntDesign.Button>

            <TouchableOpacity onPress={() => navigation.navigate('Produtos')}>
                <Text>Produtos</Text>
            </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Contato')}>
                <Text>Contato</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold'
  },
  description: {
    textAlign: 'center',
    marginVertical: 15
  },
  buttons: {
    gap: 10,
    width: '100%'
  }
});
