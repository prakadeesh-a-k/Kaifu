import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, MaterialIcons, FontAwesome } from "@expo/vector-icons"; 
import { useTheme } from "@react-navigation/native"; 
import { Animated } from "react-native";

import MusicPlayer from "./kaifu/screens/MusicPlayer";
import WelcomeScreen from "./kaifu/screens/WelcomeScreen";
import LoginScreen from "./kaifu/screens/LoginScreen";
import SignUpScreen from "./kaifu/screens/SignUpScreen";
import HomeScreen from "./kaifu/screens/HomeScreen";
import ProfileScreen from "./kaifu/screens/ProfileScreen";
import SearchScreen from "./kaifu/screens/SearchScreen";
import ArtistsScreen from "./kaifu/screens/ArtistsScreen";
import CategoryListScreen from './kaifu/screens/CategoryListScreen';
import LocalStorageScreen from './kaifu/screens/LocalStorageScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


function TabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          borderRadius: 30,
          height: 60,
          backgroundColor: colors.card, 
          elevation: 5,
          shadowOpacity: 0.25,
          shadowRadius: 10,
        },
      }}
    >
     
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <Animated.View
                style={{
                  transform: [
                    {
                      scale: focused ? 1.2 : 1,
                    },
                  ],
                }}
              >
                <Ionicons name="home" size={size} color={color} />
              </Animated.View>
            );
          },
          tabBarActiveTintColor: "#e91e63", 
          tabBarInactiveTintColor: "#8e8e8e", 
          headerShown: false,
        }}
      />
   
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Animated.View
              style={{
                transform: [
                  {
                    scale: focused ? 1.2 : 1, 
                  },
                ],
              }}
            >
              <MaterialIcons name="search" size={size} color={color} />
            </Animated.View>
          ),
          tabBarActiveTintColor: "#f7b731", 
          tabBarInactiveTintColor: "#8e8e8e", 
          headerShown: false,
        }}
      />
     
      <Tab.Screen
        name="Artists"
        component={ArtistsScreen}
        options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Animated.View
              style={{
                transform: [
                  {
                    scale: focused ? 1.2 : 1, 
                  },
                ],
              }}
            >
              <FontAwesome name="music" size={size} color={color} />
            </Animated.View>
          ),
          tabBarActiveTintColor: "#4cd137",
          tabBarInactiveTintColor: "#8e8e8e", 
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen" screenOptions={{headerShown: false}}>
     
        <Stack.Screen name="MusicPlayer" component={MusicPlayer} />
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
  
        <Stack.Screen name="Login" component={LoginScreen} />
      
        <Stack.Screen name="SignUp" component={SignUpScreen} />
       
        <Stack.Screen name="HomeScreen" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="CategoryListScreen" component={CategoryListScreen} />
        <Stack.Screen name="LocalStorageScreen" component={LocalStorageScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}