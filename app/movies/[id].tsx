import { icons } from "@/constants/icons";
import { fetchMovieDetails } from "@/services/api";
import useFetch from "@/services/useFetch";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View
    style={{
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
      marginTop: 24,
    }}
  >
    <Text
      style={{
        color: "#A8B5DB",
        fontWeight: "400",
        fontSize: 13,
      }}
    >
      {label}
    </Text>
    <Text
      style={{
        color: "#D6C6FF",
        fontWeight: "700",
        fontSize: 13,
        marginTop: 10,
        lineHeight: 18,
      }}
    >
      {value || "N/A"}
    </Text>
  </View>
);

const MovieDetails = () => {
  const { id } = useLocalSearchParams();

  const { data: movie, loading } = useFetch(() =>
    fetchMovieDetails(id as string)
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#030014",
        padding: 16,
        borderRadius: 8,
      }}
    >
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 150, // extra -> 80
        }}
      >
        <View>
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`,
            }}
            style={{
              width: "100%",
              height: 400,
            }}
            resizeMode="contain"
          />
        </View>
        <View
          style={{
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            marginTop: 24,
            paddingHorizontal: 20,
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              fontWeight: "bold",
              fontSize: 18,
              lineHeight: 24, // extra
            }}
          >
            {movie?.title}
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              marginTop: 10,
            }}
          >
            <Text
              style={{
                fontSize: 13,
                color: "#A8B5DB",
                lineHeight: 18, // extra
              }}
            >
              {movie?.release_date.split("-")[0]}
            </Text>
            <Text
              style={{
                fontSize: 13,
                color: "#A8B5DB",
                lineHeight: 18, // extra
              }}
            >
              {movie?.runtime}m
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row", // extra
              alignItems: "center", // extra
              gap: "6", // extra
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 8,
              marginTop: 10,
              backgroundColor: "#221f3d",
            }}
          >
            <Image
              source={icons.star}
              style={{
                width: 18,
                height: 18,
              }}
            />
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "bold",
                fontSize: 13,
              }}
            >
              {Math.round(movie?.vote_average ?? 0)} / 10
            </Text>
            <Text
              style={{
                color: "#FFFFFF",
                fontWeight: "bold",
                fontSize: 13,
              }}
            >
              ({movie?.vote_count} votes)
            </Text>
          </View>
          <MovieInfo label="Overview" value={movie?.overview} />
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g) => g.name).join("-") || "N/A"}
          />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%", //extra -> 50
              gap: 20, //extra
            }}
          >
            <MovieInfo
              label="Budget"
              value={`$${(movie?.budget ?? 0) / 1_000_000} million`}
            />
            <MovieInfo
              label="Revenue"
              value={`$${Math.round(movie?.revenue ?? 0) / 1_000_000} million`}
            />
          </View>
          <MovieInfo
            label="Production Companies"
            value={
              movie?.production_companies.map((c) => c.name).join("-") || "N/A"
            }
          />
        </View>
      </ScrollView>
      <TouchableOpacity
        style={{
          backgroundColor: "#AB8BFF",
          marginHorizontal: 20,
          marginBottom: 20,
          marginTop: 10,
          borderRadius: 10,
          paddingVertical: 14,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 50,
          elevation: 10,
          bottom: 20,
        }}
        onPress={router.back}
      >
        <Image
          source={icons.arrow}
          style={{
            width: 22,
            height: 22,
            marginRight: 6,
            marginTop: 2,
            transform: [{ rotate: "180deg" }],
            tintColor: "#fff",
          }}
        />
        <Text
          style={{
            color: "#FFFFFF",
            fontWeight: "600",
            fontSize: 15,
            lineHeight: 20,
          }}
        >
          Go Back
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default MovieDetails;
