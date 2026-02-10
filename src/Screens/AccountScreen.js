import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Foundation from 'react-native-vector-icons/Foundation';
import { getAuth, signOut } from '@react-native-firebase/auth';

const AccountScreen = ({ navigation }) => {
  const logoutUser = () => {
    signOut(getAuth()).then(() => {
      console.log('User signed out!');
      Alert.alert('User signed out!');
      navigation.replace('LoginScreen');
    });
  };

  const data = [
    {
      id: '1',
      icon: <Feather name="box" color="#3164e7ff" size={24} />,
      title: 'Orders',
    },
    {
      id: '2',
      icon: <Feather name="heart" color="#3164e7ff" size={24} />,
      title: 'Wishlist',
    },
    {
      id: '3',
      icon: <Feather name="gift" color="#3164e7ff" size={24} />,
      title: 'Coupons',
    },
    {
      id: '4',
      icon: <Feather name="headphones" color="#3164e7ff" size={24} />,
      title: 'HelpCenter',
    },
  ];

  const Account = [
    {
      id: '1',
      icon: <Octicons name="person" color="#3164e7ff" size={22} />,
      title: 'Edit Profile',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
    {
      id: '2',
      icon: <AntDesign name="wallet" color="#3164e7ff" size={22} />,
      title: 'Saved Credit / Debit & Gift Cards',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
    {
      id: '3',
      icon: <Feather name="map-pin" color="#3164e7ff" size={22} />,
      title: 'Saved Addresses',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
    {
      id: '4',
      icon: <FontAwesome name="language" color="#3164e7ff" size={22} />,
      title: 'Select Languages',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
    {
      id: '5',
      icon: (
        <Ionicons name="notifications-outline" color="#3164e7ff" size={22} />
      ),
      title: 'Notification Settings',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
    {
      id: '6',
      icon: <AntDesign name="lock1" color="#3164e7ff" size={22} />,
      title: 'Privacy Center',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
  ];

  const Activity = [
    {
      id: '1',
      icon: <Foundation name="page-edit" color="#3164e7ff" size={24} />,
      title: 'Reviews',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
    {
      id: '2',
      icon: (
        <MaterialIcons name="question-answer" color="#3164e7ff" size={24} />
      ),
      title: 'Questions & Answers',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
  ];

  const info = [
    {
      id: '1',
      icon: <Foundation name="page-copy" color="#3164e7ff" size={24} />,
      title: 'Terms, Policies and Licenses',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
    {
      id: '2',
      icon: <AntDesign name="questioncircleo" color="#3164e7ff" size={24} />,
      title: 'Browse FAQs',
      arrowIcon: (
        <MaterialIcons name="navigate-next" color="#6c6666ff" size={20} />
      ),
    },
  ];

  const renderItems = ({ item }) => {
    return (
      <View style={styles.itemContainer}>
        {item.icon}
        <Text style={styles.itemText}>{item.title}</Text>
      </View>
    );
  };

  const renderAccount = ({ item }) => {
    return (
      <View style={styles.accountContainer}>
        <View style={styles.leftView}>
          <View style={styles.iconBox}>{item.icon}</View>
          <Text style={styles.titleTxt}>{item.title}</Text>
        </View>
        {item.arrowIcon}
      </View>
    );
  };

  const renderActivity = ({ item }) => {
    return (
      <View style={styles.accountContainer}>
        <View style={styles.leftView}>
          <View style={styles.iconBox}>{item.icon}</View>
          <Text style={styles.titleTxt}>{item.title}</Text>
        </View>
        {item.arrowIcon}
      </View>
    );
  };

  const renderInfo = ({ item }) => {
    return (
      <View style={styles.accountContainer}>
        <View style={styles.leftView}>
          <View style={styles.iconBox}>{item.icon}</View>
          <Text style={styles.titleTxt}>{item.title}</Text>
        </View>
        {item.arrowIcon}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.btnContainer}>
        <FlatList
          data={data}
          renderItem={renderItems}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
        />
      </View>
      <View style={styles.AccountSettings}>
        <Text style={styles.settingTxt}>Account Settings</Text>
        <FlatList
          data={Account}
          renderItem={renderAccount}
          keyExtractor={item => item.id.toString()}
        />
      </View>
      <View style={styles.AccountSettings}>
        <Text style={styles.settingTxt}>My Activity</Text>
        <FlatList
          data={Activity}
          renderItem={renderActivity}
          keyExtractor={item => item.id.toString()}
        />
      </View>
      <View style={styles.AccountSettings}>
        <Text style={styles.settingTxt}>Feedback & Information</Text>
        <FlatList
          data={info}
          renderItem={renderInfo}
          keyExtractor={item => item.id.toString()}
        />
      </View>
      <TouchableOpacity style={styles.logOutBtn} onPress={logoutUser}>
        <Text style={styles.btnTxt}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20,
    // backgroundColor: '#fff',
  },
  btnContainer: {
    backgroundColor: '#ffff',
    elevation: 10,
    // marginTop: 40,
    paddingTop: 40,
    alignItems: 'center',
  },
  itemContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    paddingVertical: 5,
    width: 140,
    paddingLeft: 10,
    borderWidth: 1,
    borderColor: '#9f979771',
    borderRadius: 5,
    margin: 10,
  },
  itemText: {
    fontSize: 14,
    fontWeight: '500',
  },
  accountContainer: {
    flexDirection: 'row',
    padding: 10,
    justifyContent: 'space-between',
  },
  titleTxt: {
    marginLeft: 12,
    fontSize: 13,
  },
  AccountSettings: {
    backgroundColor: '#ffff',
    elevation: 10,
    marginTop: 10,
    padding: 15,
  },
  leftView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTxt: {
    fontSize: 16,
    fontWeight: '500',
  },
  iconBox: {
    width: 25,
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
