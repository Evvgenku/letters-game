import { use, useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, Button } from 'react-native';
import Dialog from 'react-native-dialog';
import { UsersListContext } from '../context/UsersList';

export default function DialogWindow() {
    
    //Список игроков контекст
    const {addUser, editStateCancelButton, stateCancelButton, edit, editingUser, editNewName, users} = useContext(UsersListContext) 

    //Переписывает name в соответствии с тем, что введено в инпуте диалога
    const changeName = (name) => {
        setName(name)
    }

    //Хранит имя введенное пользователем в поле диалога
    const [name, setName] = useState('')

    //Обновляет поле диалога
    useEffect(() => {
        if (edit) {
            setName(editingUser.name)
        } else {
            setName('')
        }
    }, [editingUser, edit, users])

    let title = ''
    let label = ''
    if (edit) {
        title = 'Изменение имени'
        label = 'Изменить'
    } else {
        title = 'Добавление игрока'
        label = 'Добавить'
    }
    return (
        <View>
        <Dialog.Container visible={stateCancelButton}>
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Input placeholder='Имя' value={name} onChangeText={changeName}/>
            {/* Кнопка добавления/изменения */}
            <Dialog.Button label={label} onPress={() => {
                {if (edit) {
                    editingUser.name = name
                    editNewName();
                    editStateCancelButton()
                } else {
                    addUser(name);
                    editStateCancelButton()
                }}
            }}/>
            <Dialog.Button label='Отменить' onPress={editStateCancelButton}/>
        </Dialog.Container>
        </View>
    );
}

const styles = StyleSheet.create({

});
