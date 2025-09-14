import { View, StyleSheet, Button, FlatList, Text } from 'react-native';
import { useContext, useState } from 'react';
import { TimerContext } from '../context/Timer';
import { UsersListContext } from '../context/UsersList';
import { AlfavitContext } from '../context/AlfavitContext';
import ScoreCounter from '../components/ScoreCounter';
import GameLogic from '../components/GameLogic';
import Alfavit from '../components/Alfavit';
import TimerVisual from '../components/TimerVisual';
import UsersInGame from '../components/UsersInGame';
import LetterInRound from '../components/LetterInRound';

export default function GameScreen({navigation}) {

  const {runTimer, gameRun, timerEnd, setTimerEnd} = useContext(TimerContext)

  const {users, endGame} = useContext(UsersListContext)

  const { alfavit, setAlfavit } = useContext(AlfavitContext)
  
  //Переделать функции завязанные на старый алфавит

  //Если алфавит пустой true
  const [alfavitEmpty, setAlfavitEmpty] = useState(false)

  const emptyFlag = () => {
    console.log(alfavit.length+' букв в алфавите')
    console.log(alfavitEmpty+'состояние флага пустоты')
    if (alfavit.length <= 1) {
      setAlfavitEmpty(true)
    } else {
      setAlfavitEmpty(false)
    }
  }

  //Выбрать случайную букву из текущего алфавита
  const randomLetter = () => {
    const numberOfLetters = alfavit.length
    const randomNumber = Math.floor(Math.random() * numberOfLetters)
    setLetter(alfavit[randomNumber])
  }

  //Хранит букву, которая играется
  const [letter, setLetter] = useState('?')

  //Удаляет букву из алфавита при передаче хода
  const deleteLetter = () => {
    setAlfavit((alfavit) => alfavit.filter(value => value != letter))
  }

  //Очищает играющую букву
  const questionMark = () => {
    setLetter('?')
  }

  //Хранит состояние игры (начата, не начата)
  const [gameStarted, setGameStarted] = useState(false)

  //Начать игру
  const startGame = () => {
      setGameStarted(true)
  }

  //Закончить игру. Установить флаг окончания игры. Очистить очки игроков
  const stopGame = () => {
    setGameStarted(false)
    endGame()
    setTimerEnd(true)
  }

  //Текущий игрок
  const [currentUser, setCurrentUser] = useState(0)

  //Изменение текущего игрока на следующего
  const nextUser = () => {
    setCurrentUser(() => {
      if (currentUser === users.length - 1) {
        console.log(currentUser)
        return 0
      }
      console.log(currentUser)
      return currentUser + 1
    })
  }

  //Выбор случайного игрока
  const setRandomUser = () => {
    setCurrentUser(Math.floor(Math.random() * (users.length)))
  }

  //Хранит очки игрока, пока они не будут записаны на его счет
  const [newPoints, setNewPoints] = useState(0)

  const addPoints = () => {
      setNewPoints(prev => prev + 1)
  }

  const reducePoints = () => {
      setNewPoints(prev => {
          return prev === 0 ? 0 : prev - 1
      })
  }

  const clearNewPoints = () => {
    setNewPoints(0)
  }

  //Перейти на страницу финала
  const getFinalScreen = () => {
    navigation.navigate('finalGame', {
      stopGame: stopGame,
      setTimerEnd: setTimerEnd
    })
  }

  return (
    <View style={{flex: 1, justifyContent: 'space-between'}}>
      <View>
        <View style={{marginTop: '10%'}}>
          <Alfavit />
        </View>

        <View>
          <LetterInRound letter={letter} />
        </View>

        <View style={{alignItems: 'center'}}>
          <TimerVisual />
        </View>

        <View>
          <GameLogic 
            gameStarted={gameStarted} 
            startGame={startGame} 
            gameRun={gameRun} 
            runTimer={runTimer} 
            randomLetter={randomLetter} 
            timerEnd={timerEnd} 
            setTimerEnd={setTimerEnd} 
            deleteLetter={deleteLetter} 
            questionMark={questionMark} 
            nextUser={nextUser} 
            setRandomUser={setRandomUser} 
            currentUser={currentUser} 
            newPoints={newPoints} 
            clearNewPoints={clearNewPoints}
            emptyFlag={emptyFlag}
            alfavitEmpty={alfavitEmpty}
            alfavit={alfavit}
            getFinalScreen={getFinalScreen}
          />
        </View>
        
        <View style={styles.usersList}>
            <View>
              <UsersInGame currentUser={currentUser} gameStarted={gameStarted}/>
            </View>

            <View>
              <ScoreCounter 
                newPoints={newPoints} 
                addPoints={addPoints} 
                reducePoints={reducePoints}/>
            </View>
        </View>
      </View>
      <View style={styles.button}>
        <Button title='Закончить вообще все' onPress={() => {stopGame(); navigation.goBack(); setTimerEnd(false)}} color='red' disabled={gameRun}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  usersList: {
    marginTop: 20,
    marginBottom: 10
  },
  button: {
    marginLeft: 20,
    marginRight: 20,
    marginBottom: '10%'
  }
});