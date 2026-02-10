/* eslint-disable react-hooks/exhaustive-deps */
import { Animated, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import { useIsFocused } from '@react-navigation/native';

const TopDealScreen = () => {
  const [products, setProducts] = useState([]);
  const isFocused = useIsFocused();

  const API_URL = 'https://dummyjson.com/products';

  useEffect(() => {
    const getApi = async () => {
      try {
        const res = await axios.get(API_URL);
        setProducts(res.data.products.slice(8, 18));
      } catch (error) {
        console.log(error);
      }
    };
    getApi();
  }, [isFocused]);

  const animations = useRef([]).current;

  useEffect(() => {
    if (products.length === 0) return;
    
    animations.length = 0;

    products.forEach(()=> {
      animations.push(new Animated.Value(0))
    })
    animations.forEach((anim, index)=> {
      Animated.timing(anim, {
        toValue: 1,
        duration: 800,
        delay: index * 120,
        useNativeDriver: true
      }).start();
    })
  }, [isFocused, products])




  const renderProducts = ({ item, index }) => {
    return (
      <Animated.View style={[styles.card, { opacity: animations[index]}]}>
        <Image source={{ uri: item.thumbnail }} style={styles.img} />
        <Text style={styles.title}>{item.title}</Text>
        <View style={styles.info}>
          <Text style={styles.discountTxt}>{item.discountPercentage}%off</Text>
          <Text style={styles.priceTxt}>{item.price}</Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTxt}>All your deals in one place</Text>
        <Ionicons name="search" color="#000" size={24} />
        <Ionicons name="camera-sharp" color="#000" size={24} />
        <Ionicons name="cart" color="#000" size={24} />
      </View>
      <View style={styles.listContainer}>
        <FlatList
          data={products}
          renderItem={renderProducts}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
        />
      </View>
    </View>
  );
};

export default TopDealScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    marginTop: 30,
    paddingTop: 20,
    paddingBottom: 10,
    paddingHorizontal: 15,
    backgroundColor: '#ffff',
    justifyContent: 'space-around',
  },
  headerTxt: {
    fontSize: 16,
  },
  card: {
    alignItems: 'center',
    // backgroundColor: '#fff',
    width: 130,
    margin: 10,
    padding: 10,
  },
  img: {
    height: 120,
    width: 120,
    backgroundColor: '#cdbebea3',
    borderRadius: 5
  },
  listContainer: {
    alignItems: 'center',
    paddingBottom: 80,
  },
  info: {
    flexDirection: 'row',
    gap: 10,
  },
  title: {
    fontSize: 12,
    color: '#7f7272ff'
  },
  discountTxt: {
    fontSize: 12,
    color: '#ff5733'
  },
  priceTxt: {
    fontSize: 12,
    color: '#2B7A0B'
  }
});
