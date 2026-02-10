/* eslint-disable react-native/no-inline-styles */
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Help = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="keyboard-arrow-left" color="#fff" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>24x7 Customer Support</Text>
      </View>
      <View style={styles.centerView}>
        <Text style={styles.headingTxt}>What issue are you facing?</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ paddingVertical: 20, fontSize: 12 }}>
            I want help with new GST changes
          </Text>
          <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
        </View>
        <View style={{ borderWidth: 0.5, borderColor: '#e7e1e1ff'}}/>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ paddingVertical: 20, fontSize: 12 }}>I want to manage my order</Text>
          <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
        </View>
        <View style={{ borderWidth: 0.5, borderColor: '#e7e1e1ff'}}/>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ paddingVertical: 20, fontSize: 12 }}>
            I want help with returns & refunds
          </Text>
          <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
        </View>
        <View style={{ borderWidth: 0.5, borderColor: '#e7e1e1ff'}}/>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ paddingVertical: 20, fontSize: 12 }}>
            I want help with other issues
          </Text>
          <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
        </View>
        <View style={{ borderWidth: 0.5, borderColor: '#e7e1e1ff'}}/>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ paddingVertical: 20, fontSize: 12 }}>
            I want to contact the seller
          </Text>
          <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
        </View>
      </View>
    </View>
  );
};

export default Help;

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
  centerView: {
    backgroundColor: '#fff',
    marginTop: 10,
    paddingHorizontal: 10,
    elevation: 5
  },
  headingTxt: {
    fontSize: 16,
    paddingBottom: 10,
    paddingTop: 20
  },
});
