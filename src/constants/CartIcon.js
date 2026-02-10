import { TouchableOpacity, View } from 'react-native'
import React from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const CartIcon = ({ onPress, style }) => {
  return (
    <View>
      <TouchableOpacity onPress={onPress} style={style}>
        <MaterialIcons name="shopping-cart" color="#000" size={24} />
      </TouchableOpacity>
    </View>
  )
}

export default CartIcon

// const styles = StyleSheet.create({})