import { StyleSheet, TextInput } from 'react-native'
import React from 'react'

const InputField = ({ placeholder, value, onChangeText, style}) => {
  return (
    <TextInput
    style={[styles.input, style]}
    placeholder={placeholder}
    placeholderTextColor="#676767"
    value={value}
    onChangeText={onChangeText}
    />
  )
}

export default InputField

const styles = StyleSheet.create({
    input: {
        height: 55,
        width: 317,
        borderWidth: 1,
        borderColor: '#676767',
        borderRadius: 10,
        paddingHorizontal: 16,
        fontSize: 16,
        backgroundColor: '#dbdbddff'
    }
})