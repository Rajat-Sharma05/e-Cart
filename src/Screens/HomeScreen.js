/* eslint-disable react-hooks/exhaustive-deps */
import {
  ActivityIndicator,
  Alert,
  Animated,
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { useIsFocused } from '@react-navigation/native';
import CartIcon from '../constants/CartIcon';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, increaseQuantity, decreaseQuantity } from '../redux/cartSlice';

const HomeScreen = ({ navigation, route }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  // const [addToCart, setAddToCart] = useState([]);
  const idFocused = useIsFocused();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);

  const API_URL = 'https://dummyjson.com/products';

  useEffect(() => {
    const getApi = async () => {
      try {
        setLoading(true);
        const res = await axios.get(API_URL);
        setProducts(res.data.products);
      } catch (error) {
        console.log(error);
        Alert.alert(error);
      } finally {
        setLoading(false);
      }
    };
    getApi();
  }, [idFocused]);
  

  const animations = useRef([]).current;

  useEffect(() => {
  if (products.length === 0) return;

  animations.length = 0 ;

  products.forEach(() => {
    animations.push({
      opacity: new Animated.Value(0),
      translateX: new Animated.Value(-50),
    });
  });

  animations.forEach((anim, index) => {
    Animated.parallel([
      Animated.timing(anim.opacity, {
        toValue: 1,
        duration: 400,
        delay: index * 120,
        useNativeDriver: true,
      }),
      Animated.timing(anim.translateX, {
        toValue: 0,
        duration: 1000,
        delay: index * 120,
        useNativeDriver: true,
      }),
    ]).start();
  });
}, [idFocused, products]);



  // useEffect(() => {
  //   if (route.params?.cart) {
  //     setAddToCart(route.params.cart);
  //   }
  // }, [route.params?.cart]);

  const handleAddToCart = (item) => {
    dispatch(addToCart({
    id: item.id,
    title: item.title,
    thumbnail: item.thumbnail,
    price: item.price,
    rating: item.rating,
    quantity: 1,
    }))
    // const exist = addToCart.find(p => p.id === item.id);

    // if (exist) {
    //   setAddToCart(prev =>
    //     prev.map(p =>
    //       p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p,
    //     ),
    //   );
    // } else {
    //   const addProduct = {
    //     id: item.id,
    //     title: item.title,
    //     thumbnail: item.thumbnail,
    //     price: item.price,
    //     rating: item.rating,
    //     quantity: 1,
    //   };
    //   setAddToCart(prev => prev.concat(addProduct));
    // }
  };

  // useEffect(() => {
  //   const loadCart = async () => {
  //     const updateCart = await AsyncStorage.getItem('cart');
  //     if (updateCart) {
  //       setAddToCart(JSON.parse(updateCart));
  //     }
  //   };
  //   if (idFocused) loadCart();
  // }, [idFocused]);

  // useEffect(() => {
  //   const setCart = async () => {
  //     try {
  //       await AsyncStorage.setItem('cart', JSON.stringify(addToCart));
  //       console.log('Added to Cart');
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   setCart();
  // }, [addToCart]);

  // const increase = item => {
  //   setAddToCart(prev =>
  //     prev.map(p =>
  //       p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p,
  //     ),
  //   );
  // };

  // const decrease = item => {
  //   setAddToCart(prev =>
  //     prev
  //       .map(p => (p.id === item.id ? { ...p, quantity: p.quantity - 1 } : p))
  //       .filter(p => p.quantity > 0),
  //   );
  // };

  const renderProducts = ({ item, index }) => {
    const existingItem = items.find(p => p.id === item.id);
    const quantity = existingItem ? existingItem.quantity : 0;

    return (
      <Animated.View style={[styles.card, { opacity: animations[index]?.opacity || 1,
      transform: [
        { translateX: animations[index]?.translateX || 0 }
      ], }]}>
        <Image source={{ uri: item.thumbnail }} style={styles.img} />
        <View style={styles.info}>
          <Text style={styles.titleTxt}>{item.title}</Text>
          <Text style={styles.priceTxt}>
            ${item.price}
            <Text style={styles.discountTxt}>
              {' '}
              {item.discountPercentage}%off
            </Text>
          </Text>
          <Text style={styles.ratingTxt}>⭐ {item.rating}</Text>
          <View style={styles.btns}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ProductsDetails', {
                  product: item,
                  // addToCart,
                  // increase,
                  // decrease,
                  // handleAddToCart,
                  // updateCart: setAddToCart
                })
              }
            >
              <Text style={styles.btnTxt}>View Details</Text>
            </TouchableOpacity>

            {quantity > 0 ? (
              <View style={styles.quantityContainer}>
                <TouchableOpacity onPress={() => dispatch(decreaseQuantity(item.id))}>
                  <FontAwesome name="minus" color="#ffff" size={20} />
                </TouchableOpacity>
                <Text style={styles.quantityBtn}>{quantity}</Text>
                <TouchableOpacity onPress={() => dispatch(increaseQuantity(item.id))}>
                  <FontAwesome name="plus" color="#fff" size={20} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() => handleAddToCart(item)}
              >
                <Text style={styles.addBtnTxt}>Add to Cart</Text>
              </TouchableOpacity>
            )}
            {/* <TouchableOpacity
                style={styles.addBtn}
                onPress={()=> handleAddToCart(item)}
              >
                <Text style={styles.addBtnTxt}>Add to Cart</Text>
              </TouchableOpacity> */}
          </View>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#ffff" barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={()=> navigation.openDrawer()}>
          <MaterialIcons name="menu" color="#000" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>Home</Text>
        <CartIcon
          onPress={() => navigation.navigate('Cart')}
          // , { cart: addToCart, updateCart: setAddToCart }
          style={styles.icon}
        />
        {items.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeTxt}>{items.length}</Text>
          </View>
        )}
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="black" />
          <Text>Loading...</Text>
        </View>
      ) : (
        <View style={styles.listContainer}>
          <FlatList
            data={products}
            numColumns={1}
            renderItem={renderProducts}
            keyExtractor={item => item.id.toString()}
          />
        </View>
      )}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 10,
    backgroundColor: '#fff',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  headerTxt: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
    marginLeft: 10,
  },
  icon: {
    padding: 10,
    backgroundColor: '#EFEFEF',
    borderRadius: 30,
  },
  badge: {
    position: 'absolute',
    right: 10,
    top: 30,
    backgroundColor: 'red',
    borderRadius: 10,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeTxt: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    marginVertical: 10,
    marginHorizontal: 14,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 7,
  },
  img: {
    height: 110,
    width: 100,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    paddingLeft: 14,
    justifyContent: 'space-between',
  },
  titleTxt: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222',
  },
  priceTxt: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2B7A0B',
    marginTop: 4,
  },
  discountTxt: {
    color: '#ff5733',
    fontSize: 13,
    marginLeft: 6,
  },
  ratingTxt: {
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
    marginVertical: 4,
  },
  btns: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  btnTxt: {
    fontWeight: '700',
    color: '#F83758',
    textDecorationLine: 'underline',
    // paddingVertical: 8,
    paddingHorizontal: 6,
  },
  addBtn: {
    backgroundColor: '#F83758',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
  },
  addBtnTxt: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F83758',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 20,
    minWidth: 110,
    justifyContent: 'space-between',
  },
  quantityBtn: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 10,
  },
  listContainer: {
    marginBottom: 90,
  },
  loading: {
    height: 120,
    width: 120,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    alignSelf: 'center',
    marginTop: 180,
    elevation: 10,
  },
});