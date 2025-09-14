import { View, StyleSheet, Button, Text } from 'react-native';
import { UsersListContext } from '../context/UsersList';
import { useContext } from 'react';

export default function FinalScreen({navigation, route}) {
    const {stopGame, setTimerEnd} = route.params

    const {winner} = useContext(UsersListContext)

    return (
        <View style={styles.main}>
            <View>
                <Text style={styles.text}>Победил игрок {winner.name}</Text>
                <Text style={styles.text}>Набрав {winner.count} очков</Text>
                <View style={styles.button}>
                    <Button title='Закончить вообще все' onPress={() => {navigation.navigate('main'); stopGame(), setTimerEnd(false)}}/>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    main: {
        justifyContent: 'center',
        flex: 1
    },
    text: {
        fontSize: 30,
        textAlign: 'center'
    },
    button: {
        marginTop: 10,
        marginLeft: 20,
        marginRight: 20,
        marginBottom: '10%'
  }
});