import { useState, useContext } from "react";
import { StyleSheet, View, Button, Text } from "react-native";
import { TimerContext } from "../context/Timer";

export default function ScoreCounter({reducePoints, addPoints, newPoints}) {
    //Таймер контекст
    const {gameRun} = useContext(TimerContext)

    return (
        <View>
          <View>
            <Text style={{textAlign: 'center', marginTop: 20, fontSize: 20}}>Очков набрано</Text>
            <Text style={{textAlign: 'center', marginTop: 5, fontSize: 40}}>{newPoints}</Text>
          </View>

          <View style={styles.countButtonsContainer}>
            <View style={styles.countButton}>
              <Button title='-' disabled={!gameRun} onPress={reducePoints}/>
            </View>

            <View style={styles.countButton}>
              <Button title='+' disabled={!gameRun} onPress={addPoints}/>
            </View>
          </View>
        </View>
    )
}

const styles = StyleSheet.create({
  countButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'row',
  },
  countButton: {
    flex: 1,
    margin: 20
  },
    button: {
    margin: 20
  }
})