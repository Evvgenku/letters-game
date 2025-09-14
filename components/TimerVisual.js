import { useContext } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { TimerContext } from '../context/Timer';

export default function TimerVisual({}) {
  const {timer} = useContext(TimerContext)
return (
    <View style={styles.time}>
        {/* <Text style={{textAlign: 'center', marginTop: 20, fontSize: 20}}>Время</Text> */}
        <Text style={styles.text}>{timer}</Text>
    </View>
)
}

const styles = StyleSheet.create({
  time: {
    marginTop: 5,
    backgroundColor: 'rgba(0,0,0, 0.1)',
    borderRadius: 10,
    width: 80
  },
  text: {
    textAlign: 'center',
    fontSize: 20
  }
})