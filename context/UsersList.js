import React, { createContext, useState, useEffect } from "react";
import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry";

export const UsersListContext = createContext()

export const UsersListProvider = ({children}) => {

    //Хранит игроков
    //Пример игрока {name:..., count: ..., id:...}
    const [users, setUsers] = useState([])

    //Хранит флаг, что игроков 1 и более для управления активностью кнопки начала игры
    //Если игроков нет, тогда true
    const [userCount, setUserCount] = useState(true)

    useEffect(() => {
        if (users.length > 1) {
        setUserCount(false)
        return
        }
        setUserCount(true)
    }, [users])

    //Создает id для игрока
    const createNewId = () => Math.random().toString().substring(2, 7)

    //Переключает видимость окна при нажатии кнопки отмены
    const [stateCancelButton, setStateCancelButton] = useState(false)

    const editStateCancelButton = () => setStateCancelButton(value => !value)

    //Флаг для понимания, что нажата кнопка изменить или добавить
    const [edit, setEdit] = useState(false)

    const addEdit = () => setEdit(false)

    const editEdit = () => setEdit(true)

    //Добавляет игрока
    const addUser = (name) => {
        setUsers([
        ...users,
        {name:name, count: 0, id: createNewId()}
        ])
    }

    //Удаляет игрока
    const deleteUser = (id) => {
        setUsers((obj) => {
        return obj.filter(users => users.id != id)
        })
    }

    //Хранит объект игрока, в котором нужно что-то изменить
    const [editingUser, setEditingUser] = useState(null)

    //Находит объект игрока по id и заменяет в нем имя
    const editNewName = () => {
        users.map((obj) => {
        console.log(editingUser.id, obj.id, obj.name, editingUser.name)
        if (editingUser.id === obj.id) {
            obj.name = editingUser.name
        } else {
            return
        }
        })
    }

    //Засчитать очки игроку
    const addScore = (numberOfUser, score) => {
        const oldScore = users[numberOfUser].count
        setUsers(users.map((obj, index) => index === numberOfUser ? {...obj, count: oldScore + score} : obj))
    }

    //Заканчивает игру. Сбрасывает очки всем игрокам
    const endGame = () => {
        setUsers(users.map((obj) => ({...obj, count: 0})))
    }

    //Победитель
    const [winner, setWinner] = useState('')

    //Определить победителя
    const getWinner = () => {
        let winUser = users[0];
        for (let user of users) {
            if (winUser.count < user.count) {
                winUser = user
            }
        }
        setWinner(winUser)
    }

    return (
        <UsersListContext.Provider 
                value={{
                    users, 
                    editStateCancelButton, 
                    addEdit, 
                    userCount, 
                    deleteUser, 
                    editEdit, 
                    setEditingUser, 
                    stateCancelButton, 
                    edit, 
                    editingUser, 
                    editNewName, 
                    addUser, 
                    addScore,
                    endGame,
                    winner,
                    getWinner
                }}>
            {children}
        </UsersListContext.Provider>
    )
}