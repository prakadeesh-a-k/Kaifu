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
import { LinearGradient } from "expo-linear-gradient";
import { Audio } from "expo-av";
import { useRoute } from "@react-navigation/native";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [sound, setSound] = useState(null);
  const [playbackStatus, setPlaybackStatus] = useState(null);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const route = useRoute();
  const { songUri, songName, artist, image } = route.params || {};

  // Fallback default
  const defaultSong = {
    title: "Default Song",
    artist: "Unknown Artist",
    image: require("../../assets/melody.jpg"),
  };

  useEffect(() => {
    loadAudio();

    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      startRotation();
    } else {
      stopRotation();
    }
  }, [isPlaying]);

  const loadAudio = async () => {
    try {
      if (!songUri) return;
      const { sound } = await Audio.Sound.createAsync(
        { uri: songUri },
        {},
        onPlaybackStatusUpdate
      );
      setSound(sound);
    } catch (error) {
      console.error("Error loading audio", error);
    }
  };

  const onPlaybackStatusUpdate = (status) => {
    setPlaybackStatus(status);
    if (status.didJustFinish) {
      setIsPlaying(false);
      stopRotation();
    }
  };

  const startRotation = () => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 8000,
        useNativeDriver: true,
      })
    ).start();
  };

  const stopRotation = () => {
    rotateAnim.stopAnimation();
    rotateAnim.setValue(0);
  };

  const togglePlayPause = async () => {
    if (!sound) return;
    if (isPlaying) {
      await sound.pauseAsync();
    } else {
      await sound.playAsync();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = async () => {
    if (sound) {
      await sound.setIsMutedAsync(!isMuted);
      setIsMuted(!isMuted);
    }
  };

  const skipBackward = async () => {
    if (sound && playbackStatus) {
      const newPosition = Math.max(playbackStatus.positionMillis - 10000, 0);
      await sound.setPositionAsync(newPosition);
    }
  };

  const skipForward = async () => {
    if (sound && playbackStatus) {
      const newPosition = Math.min(
        playbackStatus.positionMillis + 10000,
        playbackStatus.durationMillis
      );
      await sound.setPositionAsync(newPosition);
    }
  };

  return (
    <LinearGradient colors={["#ff7e5f", "#feb47b"]} style={styles.container}>
      <Animated.Image
        source={image || defaultSong.image}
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
        <Text style={styles.songTitle}>{songName || defaultSong.title}</Text>
        <Text style={styles.songArtist}>{artist || defaultSong.artist}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={skipBackward}>
          <Ionicons name="play-skip-back" size={32} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={togglePlayPause}>
          <Ionicons
            name={isPlaying ? "pause-circle" : "play-circle"}
            size={64}
            color="white"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={skipForward}>
          <Ionicons name="play-skip-forward" size={32} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.progressBarContainer}>
        <View
          style={[
            styles.progressBar,
            {
              width: playbackStatus
                ? `${(playbackStatus.positionMillis / playbackStatus.durationMillis) * 100}%`
                : "0%",
            },
          ]}
        />
      </View>

      <View style={styles.volumeContainer}>
        <TouchableOpacity onPress={toggleMute}>
          <Ionicons
            name={isMuted ? "volume-mute" : "volume-high"}
            size={32}
            color="white"
          />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  albumArt: {
    width: 250,
    height: 250,
    borderRadius: 125,
    marginBottom: 30,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  songInfo: {
    alignItems: "center",
    marginBottom: 20,
  },
  songTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  songArtist: {
    fontSize: 18,
    color: "gray",
    marginTop: 5,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "80%",
    marginVertical: 20,
  },
  progressBarContainer: {
    width: "100%",
    height: 8,
    backgroundColor: "#333",
    borderRadius: 5,
    overflow: "hidden",
    marginTop: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: "white",
  },
  volumeContainer: {
    marginTop: 20,
  },
});

export default MusicPlayer;
