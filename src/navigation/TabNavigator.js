/* eslint-disable react/no-unstable-nested-components */
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import HomeScreen from '../Screens/HomeScreen';
import HomeStack from '../stack/HomeStack'
import CartScreen from '../Screens/CartScreen';
import AccountScreen from '../Screens/AccountScreen';
import TopDealScreen from '../Screens/TopDealScreen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { View } from 'react-native';
import CustomBadge from '../constants/CustomBadge';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#000',
        headerShown: false,
        tabBarLabelStyle: { fontSize: 16 },
        tabBarStyle: { height: 65 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              color="#000"
              size={24}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Top Deals"
        component={TopDealScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'pricetag' : 'pricetag-outline'}
              color="#000"
              size={24}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              color="#000"
              size={24}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View>
              <Ionicons
                name={focused ? 'cart' : 'cart-outline'}
                color="#000"
                size={24}
              />
              <CustomBadge />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;