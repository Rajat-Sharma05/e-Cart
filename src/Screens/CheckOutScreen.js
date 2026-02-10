import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import profile from '../assets/images/profile.png';
import edit from '../assets/images/edit.png';

const CheckOutScreen = ({ navigation }) => {


  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back-ios" color="#000" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>Checkout</Text>
      </View>

      <ScrollView>
        <View style={styles.detailsView}>
          <View style={styles.profileContainer}>
            <Image source={profile} style={styles.img} />

            <TouchableOpacity style={styles.editIconContainer}>
              <Image source={edit} style={styles.editImg} />
            </TouchableOpacity>
          </View>
          <View style={styles.personalDetails}>
            <Text style={styles.personTxt}>Personals Details</Text>
            <Text style={styles.detailTxt}>Name</Text>
            <TextInput placeholder="Name" style={styles.input} />
            <Text style={styles.detailTxt}>Contact No.</Text>
            <TextInput placeholder="Contact Number" style={styles.input} />
            <View style={styles.border} />

            <Text style={styles.personTxt}>Address Details</Text>

            <Text style={styles.detailTxt}>Pincode</Text>
            <TextInput placeholder="Pincode" style={styles.input} />
            <Text style={styles.detailTxt}>Address</Text>
            <TextInput placeholder="Address" style={styles.input} />
            <Text style={styles.detailTxt}>Country</Text>
            <TextInput placeholder="Country" style={styles.input} />
            <Text style={styles.detailTxt}>State</Text>
            <TextInput placeholder="State" style={styles.input} />
            <Text style={styles.detailTxt}>City</Text>
            <TextInput placeholder="City" style={styles.input} />

            <View style={styles.border} />

            <Text style={styles.personTxt}>Bank Account Number</Text>
            <TextInput placeholder="Account Number" style={styles.input} />
            <Text style={styles.detailTxt}>Account Holder's Name</Text>
            <TextInput placeholder="Country" style={styles.input} />
            <Text style={styles.detailTxt}>IFSC Code</Text>
            <TextInput placeholder="Code" style={styles.input} />
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.saveBtn}>
        <Text style={styles.saveBtnTxt}>Save</Text>
      </TouchableOpacity>

    </View>
  );
};

export default CheckOutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginTop: 35,
    flexDirection: 'row',
    marginHorizontal: 20,
  },
  headerTxt: {
    fontSize: 20,
    fontWeight: '500',
    marginLeft: 95,
  },
  detailsView: {
    // alignItems: 'center'
  },
  profileContainer: {
    width: 110,
    height: 110,
    alignSelf: 'center',
    marginTop: 30,
    position: 'relative',
  },
  img: {
    width: '100%',
    height: '100%',
    borderRadius: 55,
  },
  editIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#2ab4da',
    padding: 4,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#fff',
  },
  editImg: {
    width: 14,
    height: 14.5,
  },
  personalDetails: {
    // margin: 20
  },
  personTxt: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
    marginLeft: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#C8C8C8',
    borderRadius: 10,
    height: 48,
    width: 327,
    alignSelf: 'center',
    paddingLeft: 10,
    marginVertical: 10,
  },
  detailTxt: {
    fontSize: 16,
    marginLeft: 20,
  },
  border: {
    borderBottomWidth: 1,
    borderColor: '#C4C4C4',
    margin: 10,
    marginHorizontal: 20,
    elevation: 2,
  },
  saveBtn: {
    backgroundColor: '#F83758',
    marginBottom: 15,
    padding: 15,
    marginHorizontal: 18,
    borderRadius: 10,
    marginTop: 10,
  },
  saveBtnTxt: {
    color: '#ffff',
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});