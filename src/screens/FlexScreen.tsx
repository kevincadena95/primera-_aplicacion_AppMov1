import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const FlexScreen = () => {
  return (
     <View style={styles.container}>
            <Text style={styles.box1}>Caja 1</Text> 
            <Text style={styles.box2}>Caja 2</Text> 
            <Text style={styles.box3}>Caja 3</Text> 
        </View>
  )
}

const styles= StyleSheet.create({
    container: {
    flex: 1, 
    //height: 400,
    backgroundColor: '#13707a',
    //flexDirection: 'column',
    flexDirection: 'row',
    //flexDirection: 'row-reverse',
    //justifyContent: 'space-around'
    //justifyContent: 'space-between'
    //justifyContent: 'space-evenly'
    //justifyContent: 'center'
    //justifyContent: 'flex-end',
    //alignItems: 'center'
    //alignItems: 'flex-end'

    
    },

    box1: {
        //flex: 1, 
        borderWidth: 3,
        borderColor: 'white',
        fontSize: 30,
        alignSelf: 'flex-start' // alineacion individual y tiene mayor prioridad que un justifiyContent
    },  

    box2: {
        //flex: 3,
        borderWidth: 3,
        borderColor: 'white',
        fontSize: 30
        
    },

    box3: {
        //flex: 3,
        borderWidth: 3,
        borderColor: 'white',
        fontSize: 30
        
    },


})
