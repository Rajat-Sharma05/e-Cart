/* eslint-disable react-hooks/exhaustive-deps */
import { Animated, StyleSheet, View } from 'react-native';
import React, { useEffect, useRef } from 'react';
import img from '../assets/images/splashimg.png'

const SplashScreen = ({navigation}) => {

  const slideIn = useRef(new Animated.Value(-300)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideIn, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(()=> {
    setTimeout(()=>{
      navigation.replace('LoginScreen')
    },2000)
  })


  return (
    <View style={styles.container}>
      <Animated.Image source={img} style={[styles.img, { transform: [{ translateX: slideIn }], opacity: fadeIn }]}/>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  img: {
    height: 100,
    width: 274
  }
});