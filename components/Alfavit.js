import { View, Text, Button, StyleSheet } from "react-native";
import { useContext } from "react";
import { AlfavitContext } from "../context/AlfavitContext";

export default function Alfavit() {

  const { alfavit } = useContext(AlfavitContext)

  return (
      <View>
        <View style={styles.alfavitContainer}>
          <Text style={styles.alfavit}>Алфавит:</Text>
          <Text style={{fontSize: 15}}>{alfavit}</Text>
        </View>
      </View>
  )
}

const styles = StyleSheet.create({
  alfavitContainer: {
    marginTop: 20,
    backgroundColor: 'rgba(0,0,0, 0.1)',
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 10,
    paddingLeft: 20,
    paddingRight: 20
  },
  alfavit: {
    fontSize: 20
  }
})