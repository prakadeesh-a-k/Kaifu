import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import LinearGradient from "react-native-linear-gradient";
import { theme } from "../app/theme";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const song = {
    title: "Shape of You",
    artist: "Ed Sheeran",
    image: require("../assets/images/melody.jpg"),
  };

  useEffect(() => {
    if (isPlaying) {
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 8000,
          useNativeDriver: true,
        })
      ).start();

      // Simulate progress
      Animated.timing(progress, {
        toValue: 1,
        duration: 30000, // 30 seconds (simulating song length)
        useNativeDriver: false,
      }).start();
    } else {
      rotateAnim.setValue(0);
      progress.setValue(0);
    }
  }, [isPlaying]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const skipBackward = () => {
    console.log("Skipping Backward"); // Add logic for previous song
  };

  const skipForward = () => {
    console.log("Skipping Forward"); // Add logic for next song
  };

  return (
    <LinearGradient colors={[theme.background, "#222"]} style={styles.container}>
      <Animated.Image
        source={song.image}
        style={[
          styles.albumArt,
          {
            transform: [
              {
                rotate: rotateAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0deg", "360deg"],
                }),
              },
            ],
          },
        ]}
      />

      <View style={styles.songInfo}>
        <Text style={[styles.songTitle, { color: theme.primaryColor }]}>
          {song.title}
        </Text>
        <Text style={[styles.songArtist, { color: "white" }]}>{song.artist}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={skipBackward}>
          <Ionicons name="play-skip-back" size={32} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={togglePlayPause}>
          <Ionicons name={isPlaying ? "pause" : "play"} size={42} color="orange" />
        </TouchableOpacity>
        <TouchableOpacity onPress={skipForward}>
          <Ionicons name="play-skip-forward" size={32} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.progressBarContainer}>
        <Animated.View
          style={[
            styles.progressBar,
            {
              width: progress.interpolate({
                inputRange: [0, 1],
                outputRange: ["0%", "100%"],
              }),
            },
          ]}
        />
      </View>
    </LinearGradient>
  );
};

export default MusicPlayer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  albumArt: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 20,
  },
  songInfo: {
    alignItems: "center",
    marginBottom: 20,
  },
  songTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
  songArtist: {
    fontSize: 16,
    marginTop: 5,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "60%",
    marginVertical: 20,
  },
  progressBarContainer: {
    width: "80%",
    height: 6,
    backgroundColor: "gray",
    borderRadius: 5,
    marginTop: 20,
  },
  progressBar: {
    height: 6,
    backgroundColor: "orange",
    borderRadius: 5,
  },
});
