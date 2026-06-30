import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const LocalStorageScreen = () => {
  const navigation = useNavigation();
  const [pickedFiles, setPickedFiles] = useState([]);

  const pickAudioFiles = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: 'audio/*',
        multiple: false,
      });

      if (!res.canceled && res.assets && res.assets.length > 0) {
        const pickedFile = res.assets[0]; // Fix
        console.log('Picked file:', pickedFile);
        setPickedFiles([...pickedFiles, pickedFile]);
      }
    } catch (err) {
      console.log('Error picking file:', err);
    }
  };

  const playFile = (file) => {
    navigation.navigate('MusicPlayer', { songUri: file.uri, songName: file.name }); // FIXED NAME!
  };

  return (
    <LinearGradient colors={['#FF6B6B', '#FF8E53']} style={styles.container}>
      <Text style={styles.title}>Local Storage Songs</Text>

      <TouchableOpacity style={styles.pickButton} onPress={pickAudioFiles}>
        <Text style={styles.pickButtonText}>Pick Songs</Text>
      </TouchableOpacity>

      <FlatList
        data={pickedFiles}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.songItem} onPress={() => playFile(item)}>
            <Text style={styles.songText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </LinearGradient>
  );
};

export default LocalStorageScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  pickButton: { backgroundColor: '#000', padding: 12, borderRadius: 10, marginBottom: 20 },
  pickButtonText: { color: '#fff', textAlign: 'center' },
  songItem: { padding: 10, backgroundColor: '#222', marginVertical: 6, borderRadius: 10 },
  songText: { color: '#fff' },
});
