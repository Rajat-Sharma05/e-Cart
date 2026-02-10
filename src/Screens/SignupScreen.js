/* eslint-disable react-native/no-inline-styles */
import {
  ActivityIndicator,
  Alert,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Button from '../constants/Button';
import InputField from '../constants/InputField';
import google from '../assets/images/google.png';
// import apple from '../assets/images/apple.png';
import fb from '../assets/images/facebook.png';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
  import {
    getAuth,
    createUserWithEmailAndPassword,
  } from '@react-native-firebase/auth';
import { Formik } from 'formik';
import * as Yup from 'yup';

const SignupScreen = ({ navigation }) => {
  // const [email, setEmail] = useState('');
  // const [password, setPasword] = useState('');
  const [loading, setLoading] = useState(false);

  const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  const createUser = async (values, { setSubmtting, resetForm }) => {
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(
        getAuth(),
        values.email,
        values.password,
      );
      Alert.alert('User account created');
      resetForm();
      navigation.navigate('LoginScreen');
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log('That email address is already in use!');
      }

      if (error.code === 'auth/invalid-email') {
        console.log('That email address is invalid!');
      }
      console.log(error.message);
    } finally {
      setSubmtting(false);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.welcomeTxt}>Create an{'\n'}account </Text>

      <View style={styles.centerView}>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={createUser}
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
                  onBlur={handleBlur('email')}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
              {errors.email && touched.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
              <View style={{ position: 'relative' }}>
                <MaterialIcons
                  name="lock"
                  color="#626262"
                  size={24}
                  style={{ position: 'absolute', left: 12, top: 38, zIndex: 1 }}
                />
                <InputField
                  placeholder="Password"
                  style={[styles.input, {marginTop: 25}]}
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  secureTextEntry
                />
              </View>
              {errors.password && touched.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
              {/* <View style={{ position: 'relative' }}>
          <MaterialIcons
            name="lock"
            color="#626262"
            size={24}
            style={{ position: 'absolute', left: 12, top: 14, zIndex: 1 }}
          />
          <InputField
            placeholder="Confirm Password"
            style={{ paddingLeft: 40 }}
          />
        </View> */}
              <Text style={styles.forgotTxt}>
                By clicking the <Text style={styles.innerTxt}>Register</Text>{' '}
                button, you agree{'\n'}to the public offer
              </Text>
              <Button
                title={
                  loading ? (
                    <ActivityIndicator size="large" color="#fff" />
                  ) : (
                    'Create Account'
                  )
                }
                style={styles.btn}
                onPress={handleSubmit}
              />
            </>
          )}
        </Formik>
        <Text style={styles.optionsTxt}>- OR Continue with -</Text>
        <View style={styles.bottomView}>
          <View style={styles.imgView}>
            <Image source={google} style={styles.img} />
          </View>
          {/* <View style={styles.imgView}>
            <Image source={apple} style={styles.img} />
          </View> */}
          <View style={styles.imgView}>
            <Image source={fb} style={styles.img} />
          </View>
        </View>
        <Text style={styles.createTxt}>
          I Already Have an Account{' '}
          <Text
            style={styles.signTxt}
            onPress={() => navigation.navigate('LoginScreen')}
          >
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default SignupScreen;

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
    // marginBottom: 30,
    paddingLeft: 40,
  },
  errorText: {
    color: 'red',
    // marginBottom: 10,
    marginLeft: 20,
    alignSelf: 'flex-start'
  },
  forgotTxt: {
    color: '#676767',
    fontSize: 12,
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginTop: 10,
  },
  innerTxt: {
    color: '#FF4B26',
  },
  btn: {
    marginTop: 35,
    marginBottom: 60,
  },
  optionsTxt: {
    color: '#575757',
    marginBottom: 20,
    fontSize: 12,
  },
  bottomView: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  imgView: {
    height: 54,
    width: 54,
    borderWidth: 1,
    borderRadius: 30,
    borderColor: '#F83758',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    height: 24,
    width: 24,
  },
  createTxt: {
    color: '#575757',
    fontSize: 14,
  },
  signTxt: {
    color: '#F83758',
    textDecorationLine: 'underline',
    fontSize: 14,
    fontWeight: 'semibold',
  },
});
