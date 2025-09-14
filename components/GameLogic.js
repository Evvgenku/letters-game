import { View, Text, Button, StyleSheet } from "react-native";
import { useState, useContext } from "react";
import { UsersListContext } from "../context/UsersList";

export default function GameLogic({
    gameStarted, 
    startGame, 
    gameRun, 
    runTimer, 
    randomLetter, 
    timerEnd, 
    setTimerEnd, 
    deleteLetter, 
    questionMark, 
    nextUser, 
    setRandomUser, 
    currentUser, 
    newPoints, 
    clearNewPoints,
    emptyFlag,
    alfavitEmpty,
    getFinalScreen
}) {

    const {addScore, getWinner} = useContext(UsersListContext)

    if (!gameStarted) {
        return (
            <View style={styles.button}>
                <Button title='Начать игру' onPress={() => {startGame(); setRandomUser()}}/>
            </View>
        )
    }

    if (alfavitEmpty) {
        return (
            <View style={styles.button}>
                <Button
                    disabled={gameRun}
                    title='Закончить игру' 
                    color={'green'} 
                    onPress={() => {getFinalScreen(); addScore(currentUser, newPoints); getWinner()}}
                />
            </View>
        )
    }

    if (gameStarted && !timerEnd) {
        return (
            <View style={styles.button}>
                <Button 
                    title='Старт раунда' 
                    disabled={gameRun} 
                    color={'green'} 
                    onPress={() => {
                        randomLetter(); 
                        runTimer();
                        emptyFlag()
                        }}
                />
            </View>
        )
    }

    if (gameStarted && timerEnd && !alfavitEmpty) {
        return (
            <View style={styles.button}>
                <Button 
                    title='Передать ход' 
                    color={'green'} 
                    onPress={() => {
                        setTimerEnd(false); 
                        deleteLetter(), 
                        questionMark(), 
                        nextUser(), 
                        addScore(currentUser, newPoints), 
                        clearNewPoints()
                        }}
                />
            </View>
        )
    }
}

const styles = StyleSheet.create({
  button: {
    margin: 20
  }
})