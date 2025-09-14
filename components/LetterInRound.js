import { View, Text, Button, StyleSheet, FlatList } from "react-native";

export default function LetterInRound({letter}) {

    return (
      <View>
        <Text style={styles.letter}>{letter}</Text>
      </View>
    )
}

const styles = StyleSheet.create({
    letter: {
        fontSize: 80,
        textAlign: 'center'
    }
})