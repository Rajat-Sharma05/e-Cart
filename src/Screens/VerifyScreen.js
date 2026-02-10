import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useRef } from 'react';
// import img from '../../assests/images/otp.png';
// import bg from '../../assests/images/bg.png';
import { COLORS, Fonts } from '../../constant';
import Button from '../constants/Button';

const OtpScreen = () => {
  const one = useRef(null);
  const two = useRef(null);
  const three = useRef(null);
  const four = useRef(null);
  const five = useRef(null);
  const six = useRef(null);

  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        {/* <Image source={bg} style={styles.bg} /> */}
        {/* <Image source={img} style={styles.img} /> */}
      </View>

      <Text style={styles.headingTxt}>OTP Verification</Text>
      <Text style={styles.desc}>Enter OTP sent to your registered</Text>
      <Text style={styles.label}>Email Address.</Text>

      <View style={styles.otp}>
        <TextInput
          ref={one}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={text => {
            if (text) two.current.focus();
          }}
        />

        <TextInput
          ref={two}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={text => {
            if (text) three.current.focus();
          }}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === 'Backspace') {
              one.current.focus();
            }
          }}
        />


        <TextInput
          ref={three}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={text => {
            if (text) four.current.focus();
          }}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === 'Backspace') {
              two.current.focus();
            }
          }}
        />

        <TextInput
          ref={four}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={text => {
            if (text) five.current.focus();
          }}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === 'Backspace') {
              three.current.focus();
            }
          }}
        />


        <TextInput
          ref={five}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={text => {
            if (text) six.current.focus();
          }}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === 'Backspace') {
              four.current.focus();
            }
          }}
        />

        <TextInput
          ref={six}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={() => {}}
          onKeyPress={({ nativeEvent }) => {
            if (nativeEvent.key === 'Backspace') {
              five.current.focus();
            }
          }}
        />
      </View>

      <Text style={styles.resendOtp}>
        Didn’t get the OTP?{' '}
        <Text style={styles.resendTxt}>Resend OTP - 00:56</Text>
      </Text>

      <Button title="Verify OTP" style={styles.btn} />
    </View>
  );
};

export default OtpScreen;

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
  txt: {
    color: '#676767',
  },
  mailTxt: {
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#F83758',
  },
  centerView: {
    alignItems: 'center',
  },
  otp: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    height: 52,
    width: 57,
    borderRadius: 10,
    borderColor: '#676767',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
    backgroundColor: '#dbdbddff',
  },
  bottomView: {
    marginTop: 'auto',
    alignItems: 'center',
    marginBottom: 30,
  },
  resendTxt: {
    color: '#676767',
    fontSize: 12,
  },
  innerTxt: {
    color: '#F83758',
    textDecorationLine: 'underline',
    textAlign: 'right',
  },
});
