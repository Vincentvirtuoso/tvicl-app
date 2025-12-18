import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface TabBarProps {
  icon: keyof typeof Feather.glyphMap;
  text: string;
  focused: boolean;
  iconSize?: number;
  activeColor?: string;
  inactiveColor?: string;
}

const TabBar = ({
  icon,
  text,
  focused,
  iconSize = 22,
  activeColor = "#000000",
  inactiveColor = "#A0A0A0",
}: TabBarProps) => {
  // Use useSharedValue with initial value based on focused state
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withSpring(focused ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [focused, progress]);

  // Icon animation (scale + fade)
  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: interpolate(progress.value, [0, 1], [1, 1.15]),
      },
    ],
    opacity: interpolate(progress.value, [0, 1], [0.6, 1]),
  }));

  // Text animation (fade + slide) - always render but animate opacity
  const textStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1]),
    transform: [
      {
        translateY: interpolate(progress.value, [0, 1], [4, 0]),
      },
    ],
  }));

  return (
    <View
      className="flex items-center justify-center"
      style={{
        paddingVertical: 6,
        minWidth: 65,
      }}
    >
      <Animated.View style={iconStyle}>
        <Feather
          name={icon}
          size={iconSize}
          color={focused ? activeColor : inactiveColor}
        />
      </Animated.View>

      {/* Always render text but control visibility with opacity */}
      <Animated.Text
        className="text-xs font-medium"
        style={[
          textStyle,
          {
            color: activeColor,
            position: focused ? "relative" : "absolute",
            pointerEvents: focused ? "auto" : "none",
          },
        ]}
      >
        {text}
      </Animated.Text>
    </View>
  );
};

interface TabScreen {
  name: string;
  icon: keyof typeof Feather.glyphMap;
  title: string;
  activeColor?: string;
}

const _layout = () => {
  const screens: TabScreen[] = [
    { name: "index", icon: "home", title: "Home", activeColor: "#FF6B35" },
    { name: "search", icon: "search", title: "Search", activeColor: "#4A90E2" },
    { name: "saved", icon: "heart", title: "Saved", activeColor: "#E23636" },
    { name: "profile", icon: "user", title: "Profile", activeColor: "#2E8B57" },
  ];

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,

        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          // position: "absolute",
          // left: 20,
          // right: 20,
          // bottom: 40,
          height: 75,
          marginBottom: 10,
          marginHorizontal: 20,
          // paddingBottom: 6,
          // paddingTop: 6,

          borderRadius: 40,
          borderTopWidth: 0,
          overflow: "hidden",

          // Floating shadow
          shadowColor: "#000",
          shadowOpacity: 0.12,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 5 },
          elevation: 8,
        },

        tabBarItemStyle: {
          paddingVertical: 4,
          alignItems: "center",
          justifyContent: "center",
        },
      }}
    >
      {screens.map(({ name, icon, title, activeColor }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused }) => (
              <TabBar
                icon={icon}
                text={title}
                focused={focused}
                activeColor={activeColor}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default _layout;
