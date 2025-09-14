import { useState, useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { AlfavitContext } from '../context/AlfavitContext';

export default function DynamicAlfavit() {
  //Список игроков контекст
  const {dynamicAlfavit, turnOnOff} = useContext(AlfavitContext)

  return (
    <View>
        <Text style={styles.titleText}>Буквы в игре</Text>
        <ScrollView>
            <View style={styles.main}>
                {dynamicAlfavit.map((item) => {
                    return (
                        <TouchableOpacity onPress={() => turnOnOff(item.letter)} key={item.letter}>
                            <View style={[styles.letterOn, !(item.turn) && {backgroundColor: 'rgba(232,88,88, 0.5)'}]}>
                                <Text style={styles.text}>{item.letter}</Text>
                            </View>
                        </TouchableOpacity>
                    )
                })}
            </View>
        </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        marginTop: 5,
        marginLeft: 20,
        marginRight: 20
    },
    letterOn: {
        //borderWidth: 1,
        borderRadius: 10,
        margin: 5,
        paddingLeft: 10,
        paddingRight: 10,
        backgroundColor: 'rgba(0,0,0, 0.1)'
    },
    text: {
        fontSize: 20
    },
    titleText: {
        fontSize: 20,
        marginTop: 20,
        marginLeft: 20
    }
});
