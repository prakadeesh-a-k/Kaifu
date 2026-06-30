import React, { useState, useRef, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Animated } from "react-native";
import { useNavigation } from "@react-navigation/native";
import theme from "./theme";

const categories = [
  "Pop", "Rock", "Hip-Hop", "Jazz", "Classical", "Karnatic", "Vibe", "Love", "Metal"
].map((name, index) => ({
  id: (index + 1).toString(),
  name,
  color: theme.categoryColors?.[index] || "#555",
}));

const CategoriesSection = () => {
  const [search, setSearch] = useState("");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const navigation = useNavigation(); // Access navigation

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCategoryPress = (categoryName) => {
    navigation.navigate("CategoryListScreen", { categoryName }); // Navigate to CategoryList screen
  };

  return (
    <View style={styles.section}>
      {/* Search Bar */}
      <Animated.View style={[styles.searchContainer, { transform: [{ translateY: slideAnim }], opacity: fadeAnim }]}>
        <TextInput
          style={styles.searchBar}
          placeholder="Search Categories..."
          placeholderTextColor="#CCC"
          value={search}
          onChangeText={setSearch}
        />
      </Animated.View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>
      <FlatList
        data={categories.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.categoryRow}
        renderItem={({ item }) => (
          <Animated.View style={[styles.categoryCardWrapper, { transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
              style={[styles.categoryCard, { backgroundColor: item.color }]}
              onPress={() => handleCategoryPress(item.name)} // Category click
            >
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      />
    </View>
  );
};

export default CategoriesSection;

const styles = StyleSheet.create({
  section: {
    marginVertical: 15,
    paddingHorizontal: 10,
  },
  searchContainer: {
    padding: 1,
  },
  searchBar: {
    backgroundColor: theme.components?.searchBar?.backgroundColor || "#333",
    color: "white",
    width: "100%",
    height: 50,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  sectionTitle: {
    ...theme.typography?.title,
    marginBottom: 10,
  },
  categoryRow: {
    justifyContent: "space-between",
  },
  categoryCardWrapper: {
    width: "47%",
    marginBottom: 12,
  },
  categoryCard: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  categoryText: {
    ...theme.typography?.categoryText,
    textAlign: "center",
  },
});
