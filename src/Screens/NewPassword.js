import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Button from '../constants/Button';
import InputField from '../constants/InputField';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const NewPassword = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.welcomeTxt}>Create{'\n'}New Password? </Text>

      <View style={styles.centerView}>
        <Text style={styles.txt}>
          Please enter and confirm your new password.{'\n'}You will need to
          login after you reset.
        </Text>
        <View style={{ position: 'relative' }}>
          <MaterialIcons
            name="lock"
            color="#626262"
            size={24}
            style={{ position: 'absolute', left: 12, top: 14, zIndex: 1 }}
          />
          <InputField placeholder="Enter New Password" style={{ paddingLeft: 40 }} />
        </View>
        <Text style={styles.charTxt}>must contain 8 char.</Text>
        <View style={{ position: 'relative' }}>
          <MaterialIcons
            name="lock"
            color="#626262"
            size={24}
            style={{ position: 'absolute', left: 12, top: 14, zIndex: 1 }}
          />
          <InputField placeholder="Confirm New Password" style={{ paddingLeft: 40 }} />
        </View>
        <Text style={styles.charTxt}>same as new password</Text>
      </View>
      <View style={styles.bottomView}>
        <Button title="Submit" style={styles.btn} />
      </View>
    </View>
  );
};

export default NewPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
  },
  welcomeTxt: {
    fontWeight: 'bold',
    fontSize: 36,
    marginTop: 40,
    marginBottom: 40,
    marginLeft: 20,
  },
  charTxt: {
    alignSelf: 'flex-start',
    marginLeft: 25,
    color: '#676767',
    fontSize: 12,
    marginBottom: 25,
  },
  centerView: {
    alignItems: 'center',
  },
  txt: {
    color: '#676767',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
  },
  btn: {
    alignSelf: 'center',
    marginBottom: 30,
  },
  bottomView: {
    marginTop: 'auto',
  },
});
