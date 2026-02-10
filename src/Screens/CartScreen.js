/* eslint-disable react-native/no-inline-styles */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import { useEffect } from 'react';
import {
  FlatList,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { removeFromCart } from '../redux/cartSlice'

const CartScreen = ({ navigation, route }) => {
  // const [cart, setCart] = useState([]);
  // const updateCart = route.params.updateCart;
  // const idFocused = useIsFocused();
  const { items, totalPrice } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  // useEffect(() => {
  //   if (route.params?.cart)
  //     setCart(route.params.cart);
  // }, [route.params?.cart]);

  // const handleRemove = async(item) => {
  //   const updatedCart = cart.filter(p => p.id !== item.id);
  //   setCart(updatedCart);

  //   // if (updateCart) updateCart(updatedCart);
  //   await AsyncStorage.setItem('cart', JSON.stringify(updatedCart))
  // };

  // const getTotalPrice = () => {
  //   return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // }

  // useEffect(()=> {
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
  //   }
  //   getCart();
  // },[idFocused])

  // useEffect(()=> {
  //   const saveCart = async()=> {
  //     try {
  //       await AsyncStorage.setItem('Cart', JSON.stringify(items))
  //     } catch (error) {
  //       console.log(error)
  //     }
  //   }
  //   saveCart();
  // }, [items])

  const renderCartItems = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.img} />
      <View style={styles.info}>
        <Text style={styles.titleTxt}>{item.title}</Text>
        <Text style={styles.ratingTxt}>⭐ {item.rating}</Text>
        <Text style={styles.priceTxt}>${item.price}</Text>

        <View style={styles.btns}>
          <Text>quantity: {item.quantity}</Text>

          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => dispatch(removeFromCart(item.id))}
          >
            <Text style={styles.removeTxt}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#ffff" barStyle="dark-content" />
      <View style={styles.header}>
        {/* <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
        >
          <MaterialIcons name="arrow-back-ios" color="#000" size={24} />
        </TouchableOpacity> */}
        <Text style={styles.headerTxt}>Cart</Text>
      </View>

      {items.length === 0 ? (
        <Text style={styles.emptyCart}>Your Cart is Empty!</Text>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={renderCartItems}
            keyExtractor={item => item.id}
            contentContainerStyle={{ paddingBottom: 120 }}
          />

          <View style={styles.bottomBox}>
            <View style={styles.totalContainer}>
              <Text style={styles.totalText}>Total Amount:</Text>
              <Text style={styles.totalAmount}>
                ${totalPrice.toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity style={styles.orderBtn} onPress={()=> navigation.navigate('CheckOutScreen')}>
              <Text style={styles.orderText}>Proceed To Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // marginTop: 40,
  },
  header: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // marginLeft: 20,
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
    // marginLeft: 115,
  },
  img: {
    height: 120,
    width: 100,
  },
  card: {
    flexDirection: 'row',
    gap: 5,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 10,
    margin: 10,
    height: 140,
    alignItems: 'center',
    elevation: 10,
  },
  info: {
    flex: 1,
  },
  emptyCart: {
    alignSelf: 'center',
    marginTop: 90,
    fontSize: 20,
  },
  titleTxt: {
    fontSize: 16,
  },
  ratingTxt: {
    fontSize: 18,
  },
  priceTxt: {
    fontSize: 20,
    fontWeight: '500',
    color: '#7d3232',
  },
  btns: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  removeBtn: {
    backgroundColor: '#F83758',
    alignItems: 'center',
    width: 90,
    padding: 5,
    borderRadius: 5,
  },
  removeTxt: {
    color: '#fff',
  },
  bottomBox: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 15,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalText: {
    fontSize: 18,
    fontWeight: '500',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F83758',
    marginBottom: 10
  },
  orderBtn: {
    backgroundColor: '#F83758',
    paddingVertical: 15,
    borderRadius: 10,
  },
  orderText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
});