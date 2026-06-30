import React, { useEffect, useRef } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated, Easing } from "react-native";
import LottieView from "lottie-react-native";
import { LinearGradient } from "expo-linear-gradient";

const WelcomeScreen = ({ navigation }) => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(1000)).current; // Start off-screen (bottom)
  const fadeTextAnim = useRef(new Animated.Value(0)).current; // For welcome text
  const scaleTextAnim = useRef(new Animated.Value(0.5)).current; // For text scaling effect
  const logoAnim = useRef(new Animated.Value(0)).current; // For logo bounce-in effect

  useEffect(() => {
    // Animate scale for curved box
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();

    // Animate background animation from bottom to top
    Animated.timing(bgAnim, {
      toValue: 0,
      duration: 3000,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    // Welcome text fade and scale effect
    Animated.sequence([
      Animated.timing(fadeTextAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleTextAnim, {
        toValue: 1,
        friction: 5,
        tension: 50,
        useNativeDriver: true,
      }),
    ]).start();

    // Logo bounce-in effect
    Animated.spring(logoAnim, {
      toValue: 1,
      friction: 4,
      tension: 30,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(buttonAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {/* Full-screen animated background moving from bottom to top */}
      <Animated.View style={[styles.animatedContainer, { transform: [{ translateY: bgAnim }] }]}>
        <LottieView source={require("../../assets/animations/music2.json")} autoPlay loop style={styles.animation1} />
      </Animated.View>

      {/* Logo with animation inside */}
      <Animated.View style={[styles.logoContainer, { transform: [{ scale: logoAnim }] }]}>
        <LottieView source={require("../../assets/animations/music1.json")} autoPlay loop style={styles.animation} />
        <Image source={require("../../assets/kaifulogo1.png")} style={styles.logo} />
      </Animated.View>

      {/* Animated Welcome Text */}
      <Animated.Text style={[styles.title, { opacity: fadeTextAnim, transform: [{ scale: scaleTextAnim }] }]}>
        Kaifu Welcomes You!
      </Animated.Text>

      {/* Animated Curved Box */}
      <Animated.View style={[styles.curvedBox, { transform: [{ scale: scaleAnim }] }]}>
        <Animated.View style={{ transform: [{ scale: buttonAnim }] }}>
          <TouchableOpacity onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={() => navigation.navigate("Login")}>
            <LinearGradient colors={["#FF6B6B", "#FF8E53"]} style={styles.button}>
              <Text style={styles.buttonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={() => navigation.navigate("SignUp")}>
            <LinearGradient colors={["#FF6B6B", "#FF8E53"]} style={styles.button}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={() => navigation.navigate("HomeScreen")}>
            <LinearGradient colors={["#FF6B6B", "#FF8E53"]} style={styles.button}>
              <Text style={styles.buttonText}>Home</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  animatedContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  animation1: {
    width: "100%",
    height: "100%",
    opacity: 0.9,
  },
  logoContainer: {
    width: 150,
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 95,
    overflow: "hidden",
    backgroundColor: "#fff",
    position: "relative",
  },
  animation: {
    position: "absolute",
    width: 190,
    height: 190,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    position: "absolute",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6B6B",
    textAlign: "center",
    marginBottom: 10,
  },
  curvedBox: {
    width: "90%",
    backgroundColor: "rgb(47, 46, 46)",
    borderRadius: 30,
    padding: 20,
    alignItems: "center",
    elevation: 5,
  },
  button: {
    width: 250,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default WelcomeScreen;
