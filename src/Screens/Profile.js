import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import img from '../assets/images/pro.webp';
import Feather from 'react-native-vector-icons/Feather';
import { getAuth } from '@react-native-firebase/auth';

const Profile = ({ navigation }) => {

  const user = getAuth().currentUser;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="keyboard-arrow-left" color="#fff" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>Edit Profile</Text>
      </View>
      <View style={styles.profileView}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: user?.photoURL}} style={styles.img} />
          <Feather name="edit" color="#000" size={22} style={styles.editIcon} />
        </View>
      </View>

      <View style={styles.fieldsContainer}>
        <View style={styles.fieldRow}>
          <View>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{user?.displayName}</Text>
          </View>
          <Feather name="edit" size={20} color="#000" />
        </View>

        <View style={styles.fieldRow}>
          <View>
            <Text style={styles.label}>Mobile</Text>
            <Text style={styles.value}>9876543210</Text>
          </View>
          <Feather name="edit" size={20} color="#000" />
        </View>

        <View style={styles.fieldRow}>
          <View>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>
          <Feather name="edit" size={20} color="#000" />
        </View>
      </View>
    </View>
  );
};

export default Profile;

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
  profileView: {
    alignItems: 'center',
  },
  imageWrapper: {
    position: 'relative',
  },
  img: {
    height: 100,
    width: 100,
    borderRadius: 50,
    margin: 10,
  },
  editIcon: {
    position: 'absolute',
    bottom: 5,
    right: 6,
    backgroundColor: '#fff',
    padding: 5,
    borderRadius: 20,
    elevation: 5,
  },
  fieldsContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    gap: 20,
  },
  fieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  label: {
    fontSize: 14,
    color: '#555',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
});
