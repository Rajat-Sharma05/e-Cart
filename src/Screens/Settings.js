import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Settings = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="keyboard-arrow-left" color="#fff" size={26} />
        </TouchableOpacity>
        <Text style={styles.headerTxt}>Settings</Text>
      </View>
      <View style={styles.settingsContainer}>
        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingText}>Saved Addresses</Text>
          <MaterialIcons name="keyboard-arrow-right" size={22} color="#555" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingText}>Payment Methods</Text>
          <MaterialIcons name="keyboard-arrow-right" size={22} color="#555" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingText}>Notifications</Text>
          <MaterialIcons name="keyboard-arrow-right" size={22} color="#555" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingText}>Change Password</Text>
          <MaterialIcons name="keyboard-arrow-right" size={22} color="#555" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <Text style={styles.settingText}>Help & Support</Text>
          <MaterialIcons name="keyboard-arrow-right" size={22} color="#555" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.logOutBtn}>
        <Text style={styles.btnTxt}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Settings;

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
    color: '#fff',
  },
  settingsContainer: {
    marginTop: 20,
    backgroundColor: '#ffff',
    elevation: 5,
  },

  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  settingText: {
    fontSize: 16,
    color: '#000',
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
