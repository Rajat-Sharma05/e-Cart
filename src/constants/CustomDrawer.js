/* eslint-disable react-native/no-inline-styles */
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { getAuth, signOut } from '@react-native-firebase/auth';

const CustomDrawer = ({ navigation }) => {
  const user = getAuth().currentUser;

  const logoutUser = () => {
      signOut(getAuth()).then(() => {
        console.log('User signed out!');
        Alert.alert('User signed out!');
        navigation.replace('LoginScreen');
      });
    };

  return (
    <View style={styles.container}>
      <View style={styles.profileView}>
        <Image source={{ uri: user?.photoURL }} style={styles.img} />
        <Text style={styles.txt}>{user?.displayName}</Text>
      </View>
      <View style={styles.centerView}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            gap: 10,
            margin: 10,
            alignItems: 'center',
          }}
          onPress={()=> navigation.navigate('Profile')}
        >
          <View style={styles.iconView}>
            <FontAwesome name="user" color="#000" size={24} />
          </View>
          <Text>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            gap: 10,
            margin: 10,
            alignItems: 'center',
          }}
          onPress={()=> navigation.navigate('Orders')}
        >
          <View style={styles.iconView}>
            <Ionicons name="bag-handle-sharp" color="#000" size={24} />
          </View>
          <Text>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            gap: 10,
            margin: 10,
            alignItems: 'center',
          }}
          onPress={()=> navigation.navigate('Settings')}
        >
          <View style={styles.iconView}>
            <Ionicons name="settings-sharp" color="#000" size={24} />
          </View>
          <Text>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            gap: 10,
            margin: 10,
            alignItems: 'center',
          }}
          onPress={()=> navigation.navigate('Help')}
        >
          <View style={styles.iconView}>
            <Ionicons name="headset" color="#000" size={24} />
          </View>
          <Text>Help & Support</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.logOutBtn} onPress={logoutUser}>
        <Text style={styles.btnTxt}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 35,
    justifyContent: 'space-between'
  },
  profileView: {
    alignItems: 'center',
  },
  img: {
    height: 100,
    width: 100,
    borderRadius: 50,
    margin: 10,
  },
  txt: {
    fontWeight: '500',
  },
  centerView: {
    flex: 1,
    marginTop: 10
  },
  iconView: {
    width: 30,
    alignItems: 'center',
  },
  logOutBtn: {
    borderWidth: 1,
    borderColor: '#9f979740',
    borderRadius: 5,
    paddingVertical: 10,
    marginHorizontal: 20,
    marginVertical: 25,
    backgroundColor: '#fff',
  },
  btnTxt: {
    textAlign: 'center',
    color: '#3164e7ff',
    fontWeight: '500',
  },
});