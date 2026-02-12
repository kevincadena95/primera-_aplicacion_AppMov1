import React from 'react'
import {Text, View} from 'react-native';
import { HomeMundoScreen } from './src/screens/HomeMundoScreen';
import { ContadorScreen } from './src/screens/ContadorScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BoxObjectModelScreen } from './src/screens/BoxObjectModelScreen';
import { DimensionesSreen } from './src/screens/DimensionesSreen';
import { PositionRelativa } from './src/screens/PositionRelativa';
import { PositionAbsolute } from './src/screens/PositionAbsolute';
import { FlexScreen } from './src/screens/FlexScreen';


export const App = () => {
  return(
    <SafeAreaView style={{flex: 1}}>
    {/* <HomeMundoScreen/> */}
    {/* <ContadorScreen/> */}
    {/* <BoxObjectModelScreen/> */}
    {/* <DimensionesSreen/> */}
    {/* <PositionRelativa/> */}
    {/* <PositionAbsolute/> */}
    <FlexScreen/>
    </SafeAreaView>
    
  )
}

export default App;