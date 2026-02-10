  import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
  import React from 'react'

  const Button = ({title, onPress, style}) => {

    return (
      <View>
      <TouchableOpacity style={[styles.btn, style]} onPress={onPress}>
        <Text style={styles.btntext}>{title}</Text>
      </TouchableOpacity>
      </View>
    )
  }

  export default Button

  const styles = StyleSheet.create({
    btn: {
      width: 317,
      height: 55,
      backgroundColor: '#F83758',
      padding: 14,
      borderRadius: 10,
    },

    btntext: {
      textAlign: 'center',
      color: 'white',
      fontSize: 20,
      fontWeight: 'semibold'
    },
  })