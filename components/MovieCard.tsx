import { View, Image, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { icons } from "@/constants/icons";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity
        style={{
          width: "28%",
        }}
      >
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : `https://placehol.co/600*400/1a1a1a/ffffff.png`,
          }}
          style={{
            width: "100%",
            height: 180,
            borderRadius: 10,
          }}
          resizeMode="cover"
        />

        <Text
          style={{
            fontSize: 12,
            fontWeight: "bold",
            color: "#FFFFFF",
            marginTop: 6,
          }}
          numberOfLines={1}
        >
          {title}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 3,
          }}
        >
          <Image
            style={{
              width: 14,
              height: 14,
            }}
            source={icons.star}
          />
          <Text
            style={{
              fontSize: 10,
              color: "#FFFFFF",
              fontWeight: "bold",
              textTransform: "uppercase",
            }}
          >
            {vote_average.toFixed(2)}
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              fontSize: 11,
              color: "#D1D5DB",
              fontWeight: "500",
              marginTop: 3,
            }}
          >
            {release_date?.split("-")[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

// text-xs font-medium text-light-300 uppercase
export default MovieCard;
