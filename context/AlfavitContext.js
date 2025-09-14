import React, { createContext, useState, useEffect } from "react";

export const AlfavitContext = createContext()

    export const AlfavitProvider = ({children}) => {
        const [dynamicAlfavit, setDynamicAlfavit] = useState([
    {letter: 'А', turn: true}, {letter: 'Б', turn: true}, {letter: 'В', turn: true},
    {letter: 'Г', turn: true}, {letter: 'Д', turn: true}, {letter: 'Е', turn: true},
    {letter: 'Ё', turn: true}, {letter: 'Ж', turn: true}, {letter: 'З', turn: true},
    {letter: 'И', turn: true}, {letter: 'К', turn: true}, {letter: 'Л', turn: true},
    {letter: 'М', turn: true}, {letter: 'Н', turn: true}, {letter: 'О', turn: true},
    {letter: 'П', turn: true}, {letter: 'Р', turn: true}, {letter: 'С', turn: true},
    {letter: 'Т', turn: true}, {letter: 'У', turn: true}, {letter: 'Ф', turn: true},
    {letter: 'Х', turn: true}, {letter: 'Ц', turn: true}, {letter: 'Ч', turn: true},
    {letter: 'Ш', turn: true}, {letter: 'Щ', turn: true}, {letter: 'Ъ', turn: false},
    {letter: 'Ы', turn: true}, {letter: 'Ь', turn: false}, {letter: 'Э', turn: true},
    {letter: 'Ю', turn: true}, {letter: 'Я', turn: true}
    ])

    const [alfavit, setAlfavit] = useState([])

    const turnOnOff = (pushedLetter) => {
        setDynamicAlfavit(dynamicAlfavit.map((obj) => obj.letter === pushedLetter ? {...obj, turn: !(obj.turn)} : obj))
    }

    const startAlfavit = () => {
        //setAlfavit(dynamicAlfavit.filter((obj) => obj.turn === true))
        let arr = dynamicAlfavit.filter((obj) => obj.turn === true)
        setAlfavit(arr.map((obj) => obj.letter))
    }

    return (
        <AlfavitContext.Provider value={{dynamicAlfavit, turnOnOff, alfavit, startAlfavit, setAlfavit}}>
            {children}
        </AlfavitContext.Provider>
    )
}