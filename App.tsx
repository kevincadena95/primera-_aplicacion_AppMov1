import React from 'react'
import {Text, View} from 'react-native';
import { HomeMundoScreen } from './src/screens/HomeMundoScreen';
import { ContadorScreen } from './src/screens/ContadorScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BoxObjectModelScreen } from './src/screens/BoxObjectModelScreen';


export const App = () => {
  return(
    <SafeAreaView>
    {/* <HomeMundoScreen/> */}
    {/* <ContadorScreen/> */}
    <BoxObjectModelScreen/>
    </SafeAreaView>
    
  )
}

export default App;