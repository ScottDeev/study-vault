import "./global.css";
import { useEffect, useState } from "react";
import { View, ActivityIndicator, useColorScheme } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Provider } from "react-redux";
import { Ionicons } from "@expo/vector-icons";

import { store } from "./store";
import { initDatabase } from "./db/database";

import HomeScreen from "./screens/HomeScreen";
import AddEditArticleScreen from "./screens/AddEditArticleScreen";
import ArticleDetailScreen from "./screens/ArticleDetailScreen";
import AddEditHighlightScreen from "./screens/AddEditHighlightScreen";
import AddEditNoteScreen from "./screens/AddEditNoteScreen";
import TagsScreen from "./screens/TagsScreen";
import ExportScreen from "./screens/ExportScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const INDIGO = "#4F46E5";
const OFF_WHITE = "#F5F6FA";
const MUTED = "#9CA3AF";

const headerOptions = {
  headerStyle: { backgroundColor: INDIGO },
  headerTintColor: "#FFFFFF",
  headerTitleStyle: { fontWeight: "600" },
};

function MainTabs() {
  const isDark = useColorScheme() === "dark";

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        ...headerOptions,
        tabBarActiveTintColor: INDIGO,
        tabBarInactiveTintColor: MUTED,
        tabBarStyle: {
          backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
          borderTopColor: isDark ? "#334155" : "#E5E7EB",
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Library: focused ? "albums" : "albums-outline",
            Tags: focused ? "pricetag" : "pricetag-outline",
          };
          return (
            <Ionicons name={icons[route.name]} size={size} color={color} />
          );
        },
      })}
    >
      <Tabs.Screen
        name="Library"
        component={HomeScreen}
        options={{ title: "StudyVault" }}
      />
      <Tabs.Screen
        name="Tags"
        component={TagsScreen}
        options={{ title: "Manage Tags" }}
      />
    </Tabs.Navigator>
  );
}

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  const isDark = useColorScheme() === "dark";
  const bgColor = isDark ? "#0F172A" : OFF_WHITE;

  useEffect(() => {
    initDatabase()
      .then(() => setDbReady(true))
      .catch((err) => {
        console.error("Database init failed:", err);
        setDbReady(true);
      });
  }, []);

  if (!dbReady) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: OFF_WHITE,
        }}
      >
        <ActivityIndicator size="large" color={INDIGO} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator
            screenOptions={{
              ...headerOptions,
              contentStyle: { backgroundColor: bgColor },
            }}
          >
            <Stack.Screen
              name="MainTabs"
              component={MainTabs}
              options={{ headerShown: false, title: "StudyVault" }}
            />

            <Stack.Screen
              name="AddEditArticle"
              component={AddEditArticleScreen}
              options={({ route }) => ({
                title: route.params?.articleId ? "Edit Article" : "New Article",
              })}
            />

            <Stack.Screen
              name="ArticleDetail"
              component={ArticleDetailScreen}
              options={{ title: "Article" }}
            />

            <Stack.Screen
              name="AddEditHighlight"
              component={AddEditHighlightScreen}
              options={({ route }) => ({
                title: route.params?.highlightId
                  ? "Edit Highlight"
                  : "New Highlight",
                presentation: "modal",
              })}
            />

            <Stack.Screen
              name="AddEditNote"
              component={AddEditNoteScreen}
              options={({ route }) => ({
                title: route.params?.noteId ? "Edit Note" : "New Note",
                presentation: "modal",
              })}
            />

            <Stack.Screen
              name="Export"
              component={ExportScreen}
              options={{ title: "Export", presentation: "modal" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}
