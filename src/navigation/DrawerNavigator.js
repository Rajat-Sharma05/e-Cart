import { createDrawerNavigator } from '@react-navigation/drawer'
import CustomDrawer from '../constants/CustomDrawer';
import HomeScreen from '../Screens/HomeScreen';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator drawerContent={(props)=> <CustomDrawer {...props} />}>
        <Drawer.Screen name='Home' component={HomeScreen}/>
    </Drawer.Navigator>
  )
}

export default DrawerNavigator