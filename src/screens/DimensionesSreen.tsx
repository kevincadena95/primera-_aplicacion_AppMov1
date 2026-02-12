import React from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'

export const DimensionesSreen = () => {
    //hook useWindowDimension: hook que permite capturar la dimension del dispositivo
    const{width, height} = useWindowDimensions();

  return (
    <View>
    <View style={styles.container}>
        <View style={{...styles.boxAzul, width: width*0.20}}></View>
        <View style={styles.boxNaranja}></View>
    </View>
    <Text style={styles.text}>W:{width} - H:{height}</Text>
    </View>
  )
}

const styles= StyleSheet.create({
    container: {
    backgroundColor: 'red',
        width: '100%',
        height: 600
    },

    boxAzul: {
        backgroundColor: 'blue',
        //width: '50%',
        height: '50%'
    },  

    boxNaranja: {
        backgroundColor: 'orange',
    },

    text: {
        fontSize: 30,
        fontWeight: 'bold',
    }
})

