import { View, Image, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { images } from "@/constants/images";
import MaskedView from "@react-native-masked-view/masked-view";

const TrendingCard = ({
  movie: { movie_id, title, poster_url },
  index,
}: TrendingCardProps) => {
  return (
    <Link href={`/movies/${movie_id}`} asChild>
      <TouchableOpacity
        style={{
          width: 112,
          position: "relative",
          padding: 16,
        }}
      >
        <Image
          source={{ uri: poster_url }}
          style={{
            width: 112,
            height: 168,
            borderRadius: 10,
          }}
          resizeMode="cover"
        />
        <View
          style={{
            position: "absolute",
            bottom: 28,
            left: -12,
            paddingHorizontal: 6,
            paddingVertical: 3,
            borderRadius: 9999,
          }}
        >
          <MaskedView
            maskElement={
              <Text
                style={{
                  fontWeight: "bold",
                  color: "#FFFFFF",
                  fontSize: 48,
                }}
              >
                {index + 1}
              </Text>
            }
          >
            <Image
              source={images.rankingGradient}
              style={{ width: 48, height: 48 }}
              resizeMode="cover"
            />
          </MaskedView>
        </View>

        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            marginTop: 6,
            color: "#A8B5DB",
          }}
          numberOfLines={2}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Link>
  );
};
// text-sm font-bold mt-2 text-light-200
export default TrendingCard;
