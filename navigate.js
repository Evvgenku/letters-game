import MainScreen from './screens/MainScreen';
import GameScreen from './screens/GameScreen';
import FinalScreen from './screens/FinalScreen';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';

const Stack = createStackNavigator();

export default function() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
                <Stack.Screen name='main' component={MainScreen}/>

                <Stack.Screen name='game' component={GameScreen}/>

                <Stack.Screen name='finalGame' component={FinalScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}