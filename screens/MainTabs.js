import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "./HomeScreen";
import ProfileScreen from "./ProfileScreen";
import FavorScreen from "./FavorScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs({ route }) {
  const { userId } = route.params;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#007bff",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Home") iconName = "home";
          else if (route.name === "Profile") iconName = "person";
          else if (route.name === "Favor") iconName = "star";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" options={{ title: "Accueil" }}>
        {(props) => <HomeScreen {...props} userId={userId} />}
      </Tab.Screen>
      <Tab.Screen name="Profile" options={{ title: "Profil" }}>
        {(props) => <ProfileScreen {...props} userId={userId} />}
      </Tab.Screen>
      <Tab.Screen name="Favor" options={{ title: "Favoris" }}>
        {(props) => <FavorScreen {...props} userId={userId} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
