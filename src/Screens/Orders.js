/* eslint-disable react-native/no-inline-styles */
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Orders = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="keyboard-arrow-left" color="#fff" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>My Orders</Text>
      </View>
      <View style={{alignItems: 'center', marginTop: 90}}>
        <Text>No Order Placed!</Text>
      </View>
    </View>
  );
};

export default Orders;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    paddingTop: 40,
    paddingBottom: 15,
    backgroundColor: '#F83758',
    alignItems: 'center',
    paddingLeft: 10,
    elevation: 5,
  },
  headerTxt: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 5,
    color: '#fff'
  },
});
