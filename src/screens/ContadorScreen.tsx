import React, { useState } from 'react'
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export const ContadorScreen = () => {

    //hook useState: permite manejar el estado del contador
    const [contador, setContador] = useState <number>(10);

    return (
    <View style={styles.container}>
            <Text style={styles.text}>Contador: {contador}</Text>
            {/* <Button
            title= 'Enviar'
            onPress={()=> setContador(contador+1)}
            /> */}
            <TouchableOpacity
            style={[styles.buttonContador, styles.buttonContadorSumar]}
            onPress={()=> setContador(contador+1)}>
            <Text style={styles.buttonText}>Sumar</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={[styles.buttonContador, styles.buttonContadorRestar]}
            onPress={()=> setContador(contador-1)}>
            disable={contador==0}
            <Text style={styles.buttonText}>Restar</Text>
            </TouchableOpacity>
            </View>)
}

//manejar correctamnete lso estilos en react native
const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        //alignItems: 'center'
        
    },

    text: {
        textAlign: 'center',
        fontSize: 30,
        top: -80,
        fontWeight: 'bold'
    },

    buttonContador: {
        backgroundColor: 'blue',
        width: 120,
        height: 45,
        borderRadius: 10,
        justifyContent: 'center',
        position: 'absolute',        
        bottom: 80,
    },
    
    buttonContadorSumar: {
        right: 200
    },

    buttonContadorRestar: {
        left: 200, 
    },

    buttonText: {
        color: 'white',
        fontSize: 20,
        textAlign: 'center',
        fontWeight: 'bold'
    }
});
