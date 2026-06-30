import React, { useState, useRef, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, StatusBar, SafeAreaView, Platform, Animated } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

const dummyData = [
  { name: 'Mundhinam' },
  { name: 'Ava Enna' },
  { name: 'Adiyae Kolluthe' },
  { name: 'Yethi Yethi' },
  { name: 'Oh!Shanthi Shanthi' },
];

const themeColors = {
  background: '#000000',
  button: '#808080',
  text: 'white',
};

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderItem = ({ item }) => (
    <Animated.View style={{ transform: [{ scale: scaleAnim }], opacity: fadeAnim }}>
      <LinearGradient
        colors={['#FF6B6B', '#FF8E53']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Text style={styles.cardText}>{item.name}</Text>
      </LinearGradient>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient colors={['#FF6B6B', '#FF8E53']} style={styles.fullGradient}>

        <Animated.View style={[styles.bottomLayer, { transform: [{ translateY: slideAnim }], opacity: fadeAnim }]}>
          <Searchbar
            placeholder="Search songs or artists"
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            inputStyle={{ color: themeColors.text }}
            placeholderTextColor="#CCC"
            iconColor={themeColors.text}
          />

          <FlatList
            data={dummyData.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        </Animated.View>

      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fullGradient: {
    flex: 1,
  },
  bottomLayer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 30,
    paddingHorizontal: 12,
    paddingBottom: 80,
  },
  searchBar: {
    marginBottom: 12,
    backgroundColor: '#22242A',
    borderRadius: 14,
  },
  card: {
    padding: 16,
    borderRadius: 14,
    marginVertical: 6,
  },
  cardText: {
    color: themeColors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SearchScreen;
