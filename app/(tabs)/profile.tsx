import { View, Image, Text } from "react-native";
import React from "react";
import { icons } from "@/constants/icons";

const Profile = () => {
  return (
    <View
      style={{ backgroundColor: "#030014", flex: 1, paddingHorizontal: 32 }}
    >
      <View
        style={{
          flex: 1,
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <Image
          source={icons.person}
          style={{ width: 44, height: 44 }}
          tintColor="#Fff"
        />
        <Text
          style={{
            color: "#9CA3AF",
            fontSize: 15,
            lineHeight: 20,
          }}
        >
          Profile
        </Text>
      </View>
    </View>
  );
};

export default Profile;