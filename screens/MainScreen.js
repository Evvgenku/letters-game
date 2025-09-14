import { useEffect, useContext, useState } from 'react';
import { StyleSheet, View, Button, Text, TouchableOpacity } from 'react-native';
import Users from '../components/Users';
import DialogWindow from '../components/DialogWindow';
import DynamicAlfavit from '../components/DynamicAlfavit';
import { TimerContext } from '../context/Timer';
import { UsersListContext } from '../context/UsersList';
import { AlfavitContext } from '../context/AlfavitContext';

export default function MainScreen({navigation}) {
  //Таймер контекст
  const {timer, increaseMainTime, reduceMainTime, mainTime} = useContext(TimerContext)
  
  //Список игроков контекст
  const {editStateCancelButton, addEdit, users, userCount, edit} = useContext(UsersListContext)

  const { startAlfavit } = useContext(AlfavitContext

  )
  return (
    <View>
      <View>
        <Users />
      </View>

      <View style={styles.buttons}>
        <Button title='Добавить' onPress={() => {editStateCancelButton(); addEdit(); console.log(edit)}} color={'green'} />
      </View>

      <View>
        <Text style={styles.time}>Время раунда: {mainTime}</Text>
        <View style={styles.timeButtonsContainer}>
          <View style={styles.timeButtons}>
            <Button title='-' onPress={() => reduceMainTime()}/>
          </View>
          <View style={styles.timeButtons}>
            <Button title='+' onPress={() => increaseMainTime()}/>
          </View>
        </View>
      </View>

      <View style={[styles.buttons, styles.startButton]}>
        <Button title='К игре' disabled={userCount} onPress={() => {navigation.navigate('game'); startAlfavit()}}/>
      </View>

      <View>
        <DynamicAlfavit />
      </View>

      <View>
        <DialogWindow />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 10
  },
  startButton: {
    marginTop: 30
  },
  time: {
    fontSize: 20,
    backgroundColor: 'rgba(0,0,0, 0.1)',
    marginTop: 40,
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 10,
    paddingTop: 5,
    paddingBottom: 5,
    textAlign: 'center'
  },
  timeButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'row',
  },
  timeButtons: {
    flex: 1,
    margin: 20
  }
});