import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  Animated,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Music } from "lucide-react-native";
import theme from "./theme";
import CategoriesSection from "./CategoriesSection";

const recommendations = {
  Tamil: [
    { id: "1", name: "Love", image: require("../../assets/love.jpeg") },
    { id: "2", name: "Melody", image: require("../../assets/melody.jpeg") },
    { id: "3", name: "Rock", image: require("../../assets/rock.jpeg") },
    { id: "4", name: "80s", image: require("../../assets/raju.jpeg") },
  ],
  Malayalam: Array.from({ length: 4 }, (_, i) => ({
    id: (i + 5).toString(),
    name: ["Love", "Melody", "Rock", "80s"][i],
    image: "https://via.placeholder.com/150",
  })),
  Telugu: Array.from({ length: 4 }, (_, i) => ({
    id: (i + 9).toString(),
    name: ["Love", "Melody", "Rock", "80s"][i],
    image: "https://via.placeholder.com/150",
  })),
};

const HomeScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Full-Screen Gradient Background */}
      <LinearGradient colors={["#FF6B6B", "#FF8E53"]} style={styles.fullGradient}>
        {/* Animated Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Music size={30} color="white" />
          <Text style={styles.headerText}>The Personalized Music Streamer</Text>
        </Animated.View>

        {/* Bottom Layer */}
        <View style={styles.bottomLayer}>
          <FlatList
            ListHeaderComponent={
              <>
                {/* Categories Section */}
                <CategoriesSection />

                {/* Quote Box */}
                <Animated.View style={[styles.quoteBox, { opacity: fadeAnim }]}>
                  <Text style={styles.quoteText}>🎵 I'm in Love with the Shape of You 🎶</Text>
                </Animated.View>
              </>
            }
            data={Object.keys(recommendations)}
            keyExtractor={item => item}
            renderItem={({ item: language }) => (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>{language} Recommendations</Text>
                <FlatList
                  data={recommendations[language]}
                  keyExtractor={item => item.id}
                  horizontal
                  renderItem={({ item }) => (
                    <TouchableOpacity style={styles.recommendationCard}>
                      <Image source={typeof item.image === "string" ? { uri: item.image } : item.image} style={styles.recommendationImage} />
                      <Text style={styles.recommendationText}>{item.name}</Text>
                    </TouchableOpacity>
                  )}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
            )}
          />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fullGradient: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: StatusBar.currentHeight + 20,
    paddingBottom: 20,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginLeft: 10,
  },
  bottomLayer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  section: {
    marginVertical: 15,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    ...theme.typography?.title,
    marginBottom: 10,
  },
  quoteBox: {
    backgroundColor: theme.components?.quoteBox?.backgroundColor || "#3F3F3F",
    borderRadius: 16,
    marginHorizontal: 10,
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  quoteText: {
    ...theme.typography?.quoteText,
    textAlign: "center",
  },
  recommendationCard: {
    width: 160,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    margin: 8,
    borderRadius: 10,
    backgroundColor: theme.components?.card?.backgroundColor || "#444",
  },
  recommendationImage: {
    width: 140,
    height: 160,
    borderRadius: 8,
  },
  recommendationText: {
    ...theme.typography?.recommendationText,
    textAlign: "center",
    marginTop: 5,
  },
});
