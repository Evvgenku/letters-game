import { useContext } from "react";
import { View, Text, Button, StyleSheet, FlatList } from "react-native";
import { UsersListContext } from '../context/UsersList';

export default function UsersInGame({currentUser, gameStarted}) {
    const {users} = useContext(UsersListContext)

    const activeUser = users[currentUser]


    return (
        <View>
            <FlatList 
            data={users}
            renderItem={({item}) => (
            <View style={[styles.main, (item.id === activeUser.id && gameStarted) && {backgroundColor: 'green'}]}>
                <View>
                    <Text style={styles.usersText}>{item.name}</Text>
                </View>
                <View>
                    <Text style={styles.count}>Очки: {item.count}</Text>
                </View>
            </View>
            )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
  count: {
    fontSize: 20,
    marginRight: 20
  },
    usersText: {
    fontSize: 20,
    marginLeft: 20
  },
    main: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: 'rgba(0,0,0, 0.1)',
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 10,
    paddingTop: 5,
    paddingBottom: 5
  }
})