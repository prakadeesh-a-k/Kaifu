import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import theme from "../app/theme";

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Header section with logo, title, and animation */}
      <View style={styles.headerContainer}>
        {/* Background Music Animation */}
        <LottieView
          source={require("../assets/animations/music1.json")} // Place your Lottie JSON file in assets/animations
          autoPlay
          loop
          style={styles.animation}
        />
        <LottieView
          source={require("../assets/animations/music2.json")} // Place your Lottie JSON file in assets/animations
          autoPlay
          loop
          style={styles.animation1}
        />

        <Image source={require("../assets/images/kaifulogo1.png")} style={styles.logo} />
        <Text style={styles.title}>kaifu Welcomes you!</Text>
      </View>

      {/* Navigation Buttons */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("SignUp")}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Home")}>
        <Text style={styles.buttonText}>Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#BBBBBB", // Light gray background
  },
  headerContainer: {
    backgroundColor: "#BBBBBB", // Dark gray background (same as buttons)
    width: "80%",
    paddingVertical: 30,
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 30,
    overflow: "hidden", // Ensures the animation stays within the box
  },
  animation: {
    position: "absolute",
    width: "120%",
    height: "100%",
    opacity: 0.54, // Subtle effect
  },
  animation1: {
    position: "absolute",
    width: "100%",
    height: "200%",
    opacity: 0.54, // Subtle effect
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 30,
    borderRadius: 60, // Half of width/height to make it circular
    overflow: "hidden", // Ensures the image stays within the rounded shape
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white", // Orange text
    textAlign: "center",
  },
  button: {
    backgroundColor: "#333333", // Dark gray buttons
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: theme.primaryColor, // Orange text
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default WelcomeScreen;
