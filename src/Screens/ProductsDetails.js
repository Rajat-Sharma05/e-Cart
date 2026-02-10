/* eslint-disable react-native/no-inline-styles */
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CartIcon from '../constants/CartIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import { addToCart, increaseQuantity, decreaseQuantity } from '../redux/cartSlice';
import { useDispatch, useSelector } from 'react-redux';

const ProductsDetails = ({ route, navigation }) => {
  const { product } = route.params;

  // const [cart, setCart] = useState([]);
  const idFocused = useIsFocused();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart)

  const existing = items.find(i => i.id === product.id);
  const quantity = existing ? existing.quantity : 0;

  // useEffect(() => {
  //   if (route.params?.cart) {
  //     setCart(route.params.cart);
  //   }
  // }, [route.params?.cart]);

  // useEffect(() => {
  //   const getCart = async () => {
  //     try {
  //       const cartItems = await AsyncStorage.getItem('cart');
  //       if (cartItems !== null) {
  //         setCart(JSON.parse(cartItems));
  //         console.log('Cart Items', cartItems);
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   getCart();
  // }, [idFocused]);

  // useEffect(() => {
  //   const saveCart = async () => {
  //     try {
  //       await AsyncStorage.setItem('cart', JSON.stringify(cart));
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };
  //   saveCart();
  // }, [cart]);

  // const existing = cart.find(i => i.id === product.id);
  // const quantity = existing ? existing.quantity : 0;

  // const increase = () => {
  //   const updated = cart.map(p =>
  //     p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p,
  //   );
  //   setCart(updated);
  //   // updateCart(updated);
  // };

  // const decrease = () => {
  //   const updated = cart
  //     .map(p => (p.id === product.id ? { ...p, quantity: p.quantity - 1 } : p))
  //     .filter(p => p.quantity > 0);
  //   setCart(updated);
  //   // updateCart(updated);
  // };

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      rating: product.rating,
      quantity: 1,
    }))
    };

    // const updated = [...cart, newItem];
    // setCart(updated);
  // };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios" color="#000" size={24} />
        </TouchableOpacity>

        <Text style={styles.headerTxt}>Product Details</Text>

        <CartIcon
         onPress={() => navigation.navigate('TabNavigator', {
          screen: 'Cart'
         })}
        />

        {items.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeTxt}>{items.length}</Text>
          </View>
        )}
      </View>

      <View style={styles.detailsView}>
        <Image source={{ uri: product.thumbnail }} style={styles.img} />
        <View style={styles.border} />
        <ScrollView style={{ flex: 1 }}>
          <View style={styles.infoView}>
            <Text style={styles.brandTxt}>{product.brand}</Text>
            <Text style={styles.titleTxt}>{product.title}</Text>
            <Text style={styles.priceTxt}>
              ${product.price}
              <Text style={styles.discountTxt}>
                {' '}
                {product.discountPercentage}%off
              </Text>
            </Text>
            <Text style={styles.ratingTxt}>{product.rating} ⭐</Text>
            <Text style={styles.descriptionTxt}>
              Description: {product.description}
            </Text>
            <Text style={styles.reviewTxt}>(Reviews)</Text>
            {product.reviews.map((item, index) => (
              <View key={index} style={styles.review}>
                <Text style={styles.reviewerNameTxt}>{item.reviewerName}</Text>
                <Text>Rating: {item.rating} ⭐</Text>
                <Text>{item.comment}</Text>
                <Text>{item.date}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={styles.btnView}>
        {quantity > 0 ? (
          <View style={{ flexDirection: 'row', gap: 20 }}>
            <View
              style={{
                flexDirection: 'row',
                gap: 20,
                paddingHorizontal: 20,
                paddingVertical: 10,
                borderWidth: 0.5,
                borderColor: '#575757',
                borderRadius: 10,
                marginVertical: 12,
                alignItems: 'center',
              }}
            >
              <TouchableOpacity onPress={()=> dispatch(decreaseQuantity(product.id))}>
                <FontAwesome name="minus" color="#575757" size={24} />
              </TouchableOpacity>

              <Text style={styles.quantityBtn}>{quantity}</Text>

              <TouchableOpacity onPress={() => dispatch(increaseQuantity(product.id))}>
                <FontAwesome name="plus" color="#575757" size={24} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.goToCartBtn}
              onPress={() =>
                navigation.navigate('TabNavigator', {
                  screen : 'Cart',
                  cart,
                  // updateCart: updatedCart => {
                  //   setCart(updatedCart);
                  //   // updateCart(updatedCart);
                  // },
                })
              }
            >
              <Text style={styles.goToTxt}>Go To Cart</Text>
              <MaterialIcons name="navigate-next" color="#fff" size={24} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
            <Text style={styles.btnTxt}>Add to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default ProductsDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  headerTxt: {
    alignSelf: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },
  icon: {
    padding: 5,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    right: -6,
    top: -4,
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
    fontWeight: 'bold',
  },
  detailsView: {
    flex: 1,
    alignItems: 'center',
  },
  img: {
    height: 300,
    width: 200,
  },
  infoView: {
    alignSelf: 'flex-start',
    marginHorizontal: 20,
  },
  brandTxt: {
    color: '#cd4388ff',
    fontWeight: '500',
  },
  titleTxt: {
    fontSize: 18,
    fontWeight: '300',
  },
  priceTxt: {
    fontSize: 20,
    fontWeight: '500',
    color: '#7d3232ff',
  },
  discountTxt: {
    fontSize: 14,
    color: '#513f3fff',
  },
  ratingTxt: {
    fontSize: 18,
    fontWeight: '300',
  },
  descriptionTxt: {
    color: '#513f3fff',
    fontSize: 12,
  },
  btnView: {
    marginTop: 'auto',
    alignItems: 'center',
    // paddingBottom: 10,
  },
  cartBtn: {
    alignItems: 'center',
    backgroundColor: '#F83758',
    paddingHorizontal: 80,
    paddingVertical: 15,
    borderRadius: 20,
    marginVertical: 10,
  },
  btnTxt: {
    color: '#ffff',
    fontWeight: '500',
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    width: '100%',
    marginVertical: 10,
    elevation: 3,
  },
  review: {
    marginVertical: 10,
  },
  reviewTxt: {
    fontSize: 16,
    color: '#1b085fff',
    marginTop: 10,
  },
  reviewerNameTxt: {
    fontWeight: '500',
  },
  quantityBtn: {
    color: '#575757',
    fontSize: 20,
  },
  goToCartBtn: {
    flexDirection: 'row',
    backgroundColor: '#F83758',
    paddingVertical: 16,
    paddingHorizontal: 25,
    marginVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  goToTxt: {
    color: '#fff',
    fontWeight: '500',
  },
});
