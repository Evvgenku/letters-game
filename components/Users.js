import { useState, useContext } from 'react';
import { StyleSheet, Text, View, FlatList, Button, Image, TouchableOpacity } from 'react-native';
import { UsersListContext } from '../context/UsersList';

export default function Users() {
  //Список игроков контекст
  const {users, deleteUser, editStateCancelButton, editEdit, setEditingUser} = useContext(UsersListContext)

  return (
    <View style={styles.usersList}>
        <FlatList
            data={users}
            renderItem={({item}) => (
                <View style={styles.main}>
                  <View>
                    <Text style={styles.usersText}>{item.name}</Text>
                  </View>
                  <View style={{flexDirection: 'row'}}>
                    <TouchableOpacity onPress={() => {editStateCancelButton(); editEdit(); setEditingUser(item)}}>
                      <Image style={styles.images} source={require('../assets/edit.png')}/>
                    </TouchableOpacity>
      
                    <TouchableOpacity onPress={() => deleteUser(item.id)}>
                      <Image style={styles.images} source={require('../assets/delete.png')}/>
                    </TouchableOpacity>
                  </View>
                </View>
            )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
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
  },
  usersText: {
    fontSize: 20,
    marginLeft: 20
  },
  usersList: {
    marginTop: 150,
    marginBottom: 10
  },
  test: {
    display: 'flex',
    flex: 'row',
    flexDirection: 'row'
  },
  images: {
    width: 25,
    height: 25,
    marginRight: 20
  }
});
