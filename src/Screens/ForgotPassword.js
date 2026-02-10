/* eslint-disable react-native/no-inline-styles */
import {
  ActivityIndicator,
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Button from '../constants/Button';
import InputField from '../constants/InputField';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { getAuth, sendPasswordResetEmail } from '@react-native-firebase/auth';
import { Formik } from 'formik';
import * as Yup from 'yup';

const ForgotPassword = ({ navigation }) => {
  // const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
  });

  const handleResetPassword = async (values, { setSubmitting }) => {
    // if(!email){
    //   Alert.alert('Error', 'Please enter your email');
    //   return;
    // }
    setLoading(true);
    try {
      await sendPasswordResetEmail(getAuth(), values.email);
      Alert.alert('Success', 'Password reset mail sent!');
      navigation.navigate('LoginScreen');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.welcomeTxt}>Forgot{'\n'}Password? </Text>

      <View style={styles.centerView}>
        <Formik
          initialValues={{ email: '' }}
          validationSchema={LoginSchema}
          onSubmit={handleResetPassword}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <>
              <View style={{ position: 'relative' }}>
                <FontAwesome
                  name="user"
                  color="#626262"
                  size={24}
                  style={{ position: 'absolute', left: 12, top: 14, zIndex: 1 }}
                />
                <InputField
                  placeholder="Username or Email"
                  style={styles.input}
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                {errors.email && touched.email && (
                  <Text style={styles.errorText}>{errors.email}</Text>
                )}
              </View>
              <Text style={styles.forgotTxt}>
                * We will send you a mail to set or reset{'\n'}your new password
              </Text>
              <Button
                title={
                  loading ? (
                    <ActivityIndicator size="large" color="#fff" />
                  ) : (
                    'Submit'
                  )
                }
                style={styles.btn}
                onPress={handleSubmit}
              />
            </>
          )}
        </Formik>
      </View>
    </View>
  );
};

export default ForgotPassword;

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
  centerView: {
    alignItems: 'center',
  },
  input: {
    marginBottom: 10,
    paddingLeft: 40,
  },
  errorText: {
    color: 'red',
    // marginBottom: 10,
    marginLeft: 20,
    alignSelf: 'flex-start'
  },
  forgotBtn: {
    alignSelf: 'flex-end',
  },
  forgotTxt: {
    color: '#676767',
    fontSize: 12,
    alignSelf: 'flex-start',
    marginLeft: 25,
    marginTop: 10,
  },
  btn: {
    marginTop: 50,
    marginBottom: 60,
  },
});
