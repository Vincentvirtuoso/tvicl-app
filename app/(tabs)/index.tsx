import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import {
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Animated, { FadeInRight, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");

export default function Index() {
  const quickActions = [
    {
      title: "Browse Properties",
      description: "Explore available listings",
      icon: "search" as const,
      href: "/search",
      gradient: ["#3B82F6", "#2563EB"],
    },
    {
      title: "Saved Homes",
      description: "View your favorites",
      icon: "heart" as const,
      href: "/saved",
      gradient: ["#EF4444", "#DC2626"],
    },
    {
      title: "Contact Agent",
      description: "Get professional help",
      icon: "chatbubble" as const,
      href: "/contact",
      gradient: ["#10B981", "#059669"],
    },
  ];

  const featuredProperties = [
    {
      id: "123",
      title: "Modern Downtown Apartment",
      price: "$450,000",
      beds: 3,
      baths: 2,
      sqft: "1,200",
      badge: "Premium",
      badgeColor: "#FFD700",
    },
    {
      id: "124",
      title: "Luxury Waterfront Villa",
      price: "$1,250,000",
      beds: 5,
      baths: 4,
      sqft: "3,500",
      badge: "New",
      badgeColor: "#10B981",
    },
  ];

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={["#yourPrimaryColor", "#3b82f6"]} // from-primary → to-blue-500
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        // style={styles.container}
      >
        <View
          style={{
            borderBottomLeftRadius: 32,
            borderBottomRightRadius: 32,
            backgroundImage:
              "linear-gradient(to bottom right, #3b82f6, #3b82f6)",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 5,
            paddingTop: 48,
            paddingBottom: 32,
            paddingHorizontal: 24,
            // backgroundColor: "#1E40AF",
          }}
        >
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <Text className="font-medium text-blue-100 text-sm">
                Welcome to
              </Text>
              <Text className="font-bold text-white text-4xl mt-1">
                PropertyHub
              </Text>
              <View className="flex-row items-center mt-2">
                <Ionicons name="location" size={20} color="#10B981" />
                <Text className="font-semibold text-blue-100 text-base ml-1">
                  Downtown City
                </Text>
              </View>
            </View>
            <View
              className="bg-white/20 rounded-2xl p-4"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
              }}
            >
              <Ionicons name="business" size={32} color="white" />
            </View>
          </View>
          <Text className="text-blue-50 text-base leading-6">
            Find your dream property in the city. Browse thousands of listings
            and connect with trusted agents.
          </Text>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View className="px-6 mt-6">
        <Animated.Text
          entering={FadeInUp.delay(200).duration(600)}
          style={{
            marginBottom: 16,
            fontSize: 24,
            lineHeight: 32,
            fontWeight: "bold",
          }}
        >
          Quick Actions
        </Animated.Text>
        <View className="gap-3">
          {quickActions.map((action, index) => (
            <Animated.View
              key={index}
              entering={FadeInRight.delay(300 + index * 100)
                .duration(600)
                .springify()}
            >
              <Link href={action.href} asChild>
                <TouchableOpacity
                  className="flex-row items-center p-5 rounded-3xl bg-white border-2 border-gray-300/40  active:scale-95"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.08,
                    shadowRadius: 8,
                    elevation: 3,
                    borderWidth: 2,
                  }}
                >
                  <View
                    className="rounded-2xl p-4 mr-4"
                    style={{ backgroundColor: action.gradient[0] }}
                  >
                    <Ionicons name={action.icon} size={26} color="white" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-800 font-bold text-lg">
                      {action.title}
                    </Text>
                    <Text className="text-gray-500 text-sm mt-1">
                      {action.description}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={22} color="#9CA3AF" />
                </TouchableOpacity>
              </Link>
            </Animated.View>
          ))}
        </View>
      </View>

      {/* Featured Properties */}
      <View className="px-6 mt-8">
        <Animated.View
          entering={FadeInUp.delay(600).duration(600)}
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Text className="font-bold text-2xl text-gray-800">
            Featured Properties
          </Text>
          <Link href={{ pathname: "/properties" }} asChild>
            <TouchableOpacity className="flex-row items-center">
              <Text className="text-primary font-semibold text-base">
                View All
              </Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color="#2563EB"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </Link>
        </Animated.View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            marginTop: 20,
            gap: 20,
            paddingBottom: 13,
            paddingHorizontal: 10,
          }}
        >
          {featuredProperties.map((property, index) => (
            <Animated.View
              key={property.id}
              entering={FadeInRight.delay(700 + index * 100)
                .duration(600)
                .springify()}
              style={{ width: width * 0.85 }}
            >
              <Link
                href={{
                  pathname: "/property/[id]",
                  params: { id: property.id },
                }}
                asChild
              >
                <TouchableOpacity
                  className="bg-white rounded-3xl p-5 active:scale-95"
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.1,
                    shadowRadius: 12,
                    elevation: 5,
                  }}
                >
                  {/* Badge */}
                  <View className="flex-row items-center mb-3">
                    <View
                      className="rounded-full px-3 py-1.5"
                      style={{ backgroundColor: `${property.badgeColor}20` }}
                    >
                      <View className="flex-row items-center">
                        <Ionicons
                          name="star"
                          size={14}
                          color={property.badgeColor}
                        />
                        <Text
                          className="font-bold text-xs ml-1"
                          style={{ color: property.badgeColor }}
                        >
                          {property.badge} Listing
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Property Info */}
                  <Text className="text-gray-800 font-bold text-xl mb-2">
                    {property.title}
                  </Text>

                  <View className="flex-row items-center mb-4 gap-4">
                    <View className="flex-row items-center">
                      <Ionicons name="bed" size={18} color="#6B7280" />
                      <Text className="text-gray-600 text-sm ml-1 font-medium">
                        {property.beds} Beds
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Ionicons name="water" size={18} color="#6B7280" />
                      <Text className="text-gray-600 text-sm ml-1 font-medium">
                        {property.baths} Baths
                      </Text>
                    </View>
                    <View className="flex-row items-center">
                      <Ionicons name="resize" size={18} color="#6B7280" />
                      <Text className="text-gray-600 text-sm ml-1 font-medium">
                        {property.sqft} sqft
                      </Text>
                    </View>
                  </View>

                  {/* Price & CTA */}
                  <View className="flex-row justify-between items-center pt-4 border-t border-gray-100">
                    <View>
                      <Text className="text-gray-500 text-xs mb-1">
                        Starting from
                      </Text>
                      <Text className="text-blue-600 font-bold text-2xl">
                        {property.price}
                      </Text>
                    </View>
                    <View className="bg-blue-600 px-5 py-3 rounded-2xl">
                      <Text className="text-white font-semibold text-base">
                        View Details
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Link>
            </Animated.View>
          ))}
        </ScrollView>
      </View>

      {/* Stats Section */}
      <Animated.View
        entering={FadeInUp.delay(900).duration(600)}
        className="mx-6 mt-8 mb-6"
        style={{
          marginHorizontal: 24,
          marginBottom: 24,
          marginTop: 32,
        }}
      >
        <View
          className="flex-row justify-between bg-white rounded-3xl p-6"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          <View className="items-center flex-1">
            <View className="bg-blue-50 rounded-2xl p-3 mb-2">
              <Ionicons name="home" size={28} color="#3B82F6" />
            </View>
            <Text className="font-bold text-2xl text-gray-800">5k+</Text>
            <Text className="text-gray-500 text-sm mt-1">Properties</Text>
          </View>
          <View className="w-px bg-gray-200" />
          <View className="items-center flex-1">
            <View className="bg-blue-50 rounded-2xl p-3 mb-2">
              <Ionicons name="people" size={28} color="#3B82F6" />
            </View>
            <Text className="font-bold text-2xl text-gray-800">200+</Text>
            <Text className="text-gray-500 text-sm mt-1">Agents</Text>
          </View>
          <View className="w-px bg-gray-200" />
          <View className="items-center flex-1">
            <View className="bg-blue-50 rounded-2xl p-3 mb-2">
              <Ionicons name="trending-up" size={28} color="#3B82F6" />
            </View>
            <Text className="font-bold text-2xl text-gray-800">98%</Text>
            <Text className="text-gray-500 text-sm mt-1">Satisfaction</Text>
          </View>
        </View>
      </Animated.View>

      {/* Bottom Spacing for Tab Bar */}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}
