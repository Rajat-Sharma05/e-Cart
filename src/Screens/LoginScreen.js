/* eslint-disable react-native/no-inline-styles */
import {
  ActivityIndicator,
  Alert,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Button from '../constants/Button';
import InputField from '../constants/InputField';
import google from '../assets/images/google.png';
// import apple from '../assets/images/apple.png';
import fb from '../assets/images/facebook.png';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {
  getAuth,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';
import {
  GoogleAuthProvider,
  signInWithCredential,
} from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { FacebookAuthProvider } from '@react-native-firebase/auth';
import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
import { Formik } from 'formik';
import * as Yup from 'yup';

const LoginScreen = ({ navigation }) => {
  // const [email, setEmail] = useState('');
  // const [password, setPasword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '815594091452-pe6e72rdup0bl746k4bdkmh7tm175crg.apps.googleusercontent.com',
    });
  }, []);

  const onGoogleButtonPress = async () => {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    await GoogleSignin.signOut();

    const signInResult = await GoogleSignin.signIn();

    console.log('User Info:', signInResult.data.user);
    console.log('User Info:', signInResult.data.user.name);
    console.log('User Info:', signInResult.data.user.photo);

    let idToken = signInResult.data?.idToken || signInResult.idToken;

    if (!idToken) {
      throw new Error('No ID token found');
    }

    const googleCredential = GoogleAuthProvider.credential(idToken);

    return signInWithCredential(getAuth(), googleCredential);
  };

  const facebookLogin = async () => {
    const result = await LoginManager.logInWithPermissions([
      'public_profile',
      'email',
    ]);

    console.log('user info:', result);

    if (result.isCancelled) {
      throw 'User cancelled the login process';
    }

    // Once signed in, get the users AccessToken
    const data = await AccessToken.getCurrentAccessToken();

    if (!data) {
      throw 'Something went wrong obtaining access token';
    }

    // Create a Firebase credential with the AccessToken
    const facebookCredential = FacebookAuthProvider.credential(
      data.accessToken,
    );

    // Sign-in the user with the credential
    return signInWithCredential(getAuth(), facebookCredential);
  };

  const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  const loginUser = async (values, { setSubmitting }) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(
        getAuth(),
        values.email,
        values.password,
      );
      Alert.alert('User logged in');
      navigation.replace('TabNavigator');
    } catch (error) {
      Alert.alert(error.message);
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.welcomeTxt}>Welcome{'\n'}Back! </Text>

      <View style={styles.centerView}>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={loginUser}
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
                  style={{ paddingLeft: 40, marginTop: 25 }}
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  secureTextEntry
                />
              </View>
              {errors.password && touched.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
              <TouchableOpacity
                style={styles.forgotBtn}
                onPress={() => navigation.navigate('ForgotPassword')}
              >
                <Text style={styles.forgotTxt}>Forgot Password?</Text>
              </TouchableOpacity>
              <Button
                title={
                  loading ? (
                    <ActivityIndicator size="large" color="#fff" />
                  ) : (
                    'Login'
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
          <TouchableOpacity
            style={styles.imgView}
            onPress={() =>
              onGoogleButtonPress().then(() =>
                navigation.replace('TabNavigator'),
              )
            }
          >
            <Image source={google} style={styles.img} />
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.imgView}>
            <Image source={apple} style={styles.img} />
          </TouchableOpacity> */}
          <TouchableOpacity
            style={styles.imgView}
            onPress={() =>
              facebookLogin().then(() => navigation.replace('TabNavigator'))
            }
          >
            <Image source={fb} style={styles.img} />
          </TouchableOpacity>
        </View>
        <View style={styles.bottomContainer}>
          <Text style={styles.createTxt}>Create An Account</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignupScreen')}>
            <Text style={styles.signTxt}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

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
    alignSelf: 'flex-start',
  },
  forgotBtn: {
    alignSelf: 'flex-end',
  },
  forgotTxt: {
    color: '#F83758',
    fontSize: 12,
    marginRight: 25,
    marginTop: 10,
  },
  btn: {
    marginTop: 50,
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
  bottomContainer: {
    flexDirection: 'row',
    gap: 5,
  },
});
