  /* eslint-disable react-native/no-inline-styles */
  import { View, Text } from 'react-native';
  import React, { useEffect, useState } from 'react';
  import AsyncStorage from '@react-native-async-storage/async-storage';
  import { useSelector } from 'react-redux';


  const CustomBadge = () => {
    // const [cartCount, setCartCount] = useState(0);
    const { items } = useSelector(state => state.cart);

    if(items.length === 0) return null; 

    // useEffect(() => {
    //   const interval = setInterval(async () => {
    //     const updateCart = await AsyncStorage.getItem('cart');
    //     const items = updateCart ? JSON.parse(updateCart) : [];
    //     setCartCount(items.length);
    //   }, 400);

    //   return () => clearInterval(interval);
    // }, []);

    // if(cartCount === 0) return null;

    return (
      <View
        style={{
          position: 'absolute',
          right: -6,
          top: -3,
          backgroundColor: 'red',
          borderRadius: 10,
          paddingHorizontal: 5,
          paddingVertical: 1,
        }}
      >
        <Text style={{ fontSize: 10, color: '#ffff'}}>{items.length}</Text>
      </View>
    );
  };

  export default CustomBadge;