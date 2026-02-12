import React from 'react'
import { StyleSheet, View } from 'react-native'

export const PositionRelativa = () => {
  return (
     <View style={styles.container}>
        <View style={styles.boxAzul}></View>
        <View style={styles.boxNaranja}></View>
     </View>
  )
}

const styles= StyleSheet.create({
    container: {
    //flex: 1,
    width: 300,
    height: 300,
    backgroundColor: '#13707a',
    alignItems: 'center',
    justifyContent: 'center'
    },

    boxAzul: {
        backgroundColor: 'blue',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        //position: 'relative'
        //posiciones: top, bottom, left, right
        //top: 130,
        //left:50
    },  

    boxNaranja: {
        backgroundColor: 'orange',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white'
    },


})
