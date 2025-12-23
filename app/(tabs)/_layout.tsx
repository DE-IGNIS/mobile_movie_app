import React from "react";
import { Tabs } from "expo-router";
import { Text, Image, ImageBackground, View } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import { moderateScale, verticalScale } from "react-native-size-matters";

// to reduce redundancy
const TabIcon = ({ focused, icon, title }: any) => {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        style={{
          flexDirection: "row",
          width: "100%",
          flex: 1,
          minWidth: moderateScale(100),
          minHeight: moderateScale(64),
          marginTop: 12,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 9999,
          overflow: "hidden",
        }}
      >
        <Image
          source={icon}
          style={{ tintColor: "#151312", width: 20, height: 20 }}
        />
        <Text
          style={{
            color: "#6b7280", // text-secondary
            fontSize: 16,
            fontWeight: "600",
            marginLeft: 8,
          }}
        >
          {title}
        </Text>
      </ImageBackground>
    );
  }
  return (
    <View
      style={{
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 12,
        borderRadius: 9999,
      }}
    >
      <Image
        source={icon}
        style={{
          width: moderateScale(20),
          height: moderateScale(20),
          tintColor: "#A8B5DB",
        }}
      ></Image>
    </View>
  );
};

const _Layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0f0D23",
          borderRadius: moderateScale(25),
          marginHorizontal: moderateScale(16),
          marginBottom: verticalScale(28),
          height: moderateScale(48),
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "0f0d23",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title="Home" />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.search} title="Search" />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.save} title="Saved" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.person} title="Profile" />
          ),
        }}
      />
    </Tabs>
  );
};

export default _Layout;
