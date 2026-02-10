import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../Screens/SplashScreen';
import LoginScreen from '../Screens/LoginScreen';
import SignupScreen from '../Screens/SignupScreen';
import ForgotPassword from '../Screens/ForgotPassword';
import NewPassword from '../Screens/NewPassword';
import VerifyScreen from '../Screens/VerifyScreen';
import ProductsDetails from '../Screens/ProductsDetails';
import CheckOutScreen from '../Screens/CheckOutScreen';
import TabNavigator from './TabNavigator'
import Help from '../Screens/Help'
import Profile from '../Screens/Profile'
import Orders from '../Screens/Orders'
import Settings from '../Screens/Settings'

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="SignupScreen" component={SignupScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
      <Stack.Screen name="NewPassword" component={NewPassword} />
      <Stack.Screen name="VerifyScreen" component={VerifyScreen} />


      <Stack.Screen name='TabNavigator' component={TabNavigator}/>
      <Stack.Screen name="ProductsDetails" component={ProductsDetails} />
      <Stack.Screen name="CheckOutScreen" component={CheckOutScreen} />
      <Stack.Screen name="Help" component={Help} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Orders" component={Orders} />
      <Stack.Screen name="Settings" component={Settings} />
    </Stack.Navigator>
  );
};

export default AuthStack;
