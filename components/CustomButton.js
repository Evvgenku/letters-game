import { Button, View, StyleSheet } from "react-native";

export default function CustomButton({title, color, func, disabled} = {}) {
    return(
        <View style={styles.button}>
            <Button title={title} color={color} onPress={func} disabled={disabled}/>
        </View>
    )
}

const styles = StyleSheet.create({
    button: {
        margin: 20
    }
})