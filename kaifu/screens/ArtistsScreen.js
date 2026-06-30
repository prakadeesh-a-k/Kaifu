import React from 'react';
import { View, FlatList, Text, StyleSheet, StatusBar, SafeAreaView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const themeColors = {
  background: '#000000',
  text: 'white',
};

const dummyArtists = [
  { id: '1', name: 'Artist 1' },
  { id: '2', name: 'Artist 2' },
  { id: '3', name: 'Artist 3' },
  // Add more artists as needed
];

const ArtistsScreen = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <LinearGradient
      colors={['#FF6B6B', '#FF8E53']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.cardText}>{item.name}</Text>
    </LinearGradient>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <LinearGradient colors={['#FF6B6B', '#FF8E53']} style={styles.fullGradient}>
        <View style={styles.bottomLayer}>
          <Text style={styles.title}>Artists</Text>
          <FlatList
            data={dummyArtists}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
          <TouchableOpacity
            style={styles.localStorageButton}
            onPress={() => navigation.navigate('LocalStorageScreen')}
          >
            <Text style={styles.buttonText}>Local Storage</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default ArtistsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fullGradient: {
    flex: 1,
  },
  bottomLayer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 10 : 30,
    paddingHorizontal: 12,
    paddingBottom: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: themeColors.text,
    marginBottom: 12,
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
  localStorageButton: {
    marginTop: 20,
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#808080',
  },
  buttonText: {
    color: themeColors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
