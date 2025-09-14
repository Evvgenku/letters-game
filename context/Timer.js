import React, { createContext, useState, useEffect } from "react";

export const TimerContext = createContext()

export const TimerProvider = ({children}) => {

    //Хранит время, установленное в главном меню. Изменяется только кнопками
    const [mainTime, setMainTime] = useState(60)

    //Хранит время таймера для отсчета времени
    const [timer, setTimer] = useState(mainTime)

    useEffect(() => {
        setTimer(mainTime)
    }, [mainTime])

    //Увеличивает стартовое время таймера
    const increaseMainTime = () => {
        setMainTime(prev => prev + 5);
    }

    //Уменьшает стартовое время таймера
    const reduceMainTime = () => setMainTime(prev => {
        return mainTime === 0 ? 0 : prev - 5 
    })

    //Хранит состояния таймера (запущен или нет)
    const [stateTimer, setStateTimer] = useState(null)
    
    // Состояние раунда. Если запущен true
    const [gameRun, setGameRun] = useState(false)

    //Хранит состояние, что таймер отработал
    const [timerEnd, setTimerEnd] = useState(false)

    //Запуск обратного отсчета. По истечении времени возврат к установленному значению
    const runTimer = () => {
        setGameRun(true)
        setTimerEnd(false)
        if (stateTimer) {
            return;
        };
        const id = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 0) {
                    clearInterval(id)
                    setStateTimer(null)
                    setGameRun(false)
                    setTimerEnd(true)
                    console.log(timerEnd)
                    return mainTime
                }
                return prev - 1
            })
        }, 1000)
        setStateTimer(id)
    }

    return (
        <TimerContext.Provider value={{timer, increaseMainTime, reduceMainTime, runTimer, gameRun, mainTime, timerEnd, setTimerEnd}}>
            {children}
        </TimerContext.Provider>
    )
}