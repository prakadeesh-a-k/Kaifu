import React, { useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const LoginScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current; 
  const pressAnim = useRef(new Animated.Value(1)).current; 

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(pressAnim, {
      toValue: 0.95, 
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 1, 
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <LinearGradient colors={['#FF6B6B', '#FF8E53']} style={styles.fullGradient}>
      
      <Animated.Text style={[styles.title, { transform: [{ scale: scaleAnim }] }]}>
        Login
      </Animated.Text>

      
      <Animated.View style={[styles.curvedBox, { transform: [{ scale: scaleAnim }, { scale: pressAnim }] }]}>
        <TextInput placeholder="Email" style={styles.input} placeholderTextColor="#aaa" />
        <TextInput placeholder="Password" style={styles.input} secureTextEntry placeholderTextColor="#aaa" />

        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>

       
        <TouchableOpacity
          style={styles.button}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <LinearGradient colors={['#FF6B6B', '#FF8E53']} style={styles.buttonGradient}>
            <Text style={styles.buttonText}>Login</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.switchText}>Don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  fullGradient: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  curvedBox: {
    width: '90%',
    backgroundColor: 'rgb(47, 46, 46)',
    borderRadius: 30,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  input: { width: '100%', padding: 15, backgroundColor: 'white', borderRadius: 10, color: '#333', marginBottom: 10 },
  forgotPassword: { color: '#FF8E53', marginBottom: 15 },
  button: { width: '100%', borderRadius: 10, overflow: 'hidden', marginTop: 10 },
  buttonGradient: { padding: 15, alignItems: 'center', borderRadius: 10 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  switchText: { color: '#FF8E53', marginTop: 15 },
});

export default LoginScreen;
