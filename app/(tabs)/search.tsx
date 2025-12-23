import { View, Image, Text, FlatList, ActivityIndicator } from "react-native";
import React, { useEffect, useState } from "react";
import { images } from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import { fetchMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { updateSearchCount } from "@/services/appwrite";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: movies,
    loading: moviesloading,
    error: moviesError,
    refetch: loadMovies,
    reset,
  } = useFetch(
    () =>
      fetchMovies({
        query: searchQuery,
      }),
    false
  );

  useEffect(() => {
    // debouncing
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();
      } else {
        reset();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useEffect(() => {
    if (movies?.length > 0 && movies?.[0]) {
      updateSearchCount(searchQuery, movies[0]);
    }
  }, [movies]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#030014",
      }}
    >
      <Image
        source={images.bg}
        style={{
          flex: 1,
          position: "absolute",
          width: "100%",
          zIndex: 0,
        }}
        resizeMode="cover"
      />

      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        style={{
          paddingHorizontal: 16,
        }}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "center",
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "center",
                marginTop: 64,
                alignItems: "center",
              }}
            >
              <Image
                source={icons.logo}
                style={{
                  width: 44,
                  height: 36,
                }}
              />
            </View>
            <View style={{ marginVertical: 16 }}>
              <SearchBar
                placeholder="Search movies..."
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>
            {moviesloading && (
              <ActivityIndicator
                size="large"
                color="#FFFFFF"
                style={{ marginVertical: 10 }}
              />
            )}
            {moviesError && (
              <Text
                style={{
                  color: "#EF4444",
                  paddingHorizontal: 16,
                  marginVertical: 10,
                }}
              >
                Error : {moviesError.message}
              </Text>
            )}

            {!moviesloading &&
              !moviesError &&
              searchQuery.trim() &&
              movies?.length > 0 && (
                <Text
                  style={{
                    fontSize: 18,
                    color: "#FFFFFF",
                    fontWeight: "bold",
                  }}
                >
                  Search Results for{" "}
                  <Text
                    style={{
                      color: "#AB8BFF",
                    }}
                  >
                    {searchQuery}
                  </Text>
                </Text>
              )}
          </>
        }
        ListEmptyComponent={
          !moviesloading &&
          !moviesError &&
          (!searchQuery?.trim() || movies?.length === 0) ? (
            <View style={{ marginTop: 32, paddingHorizontal: 16 }}>
              <Text style={{ textAlign: "center", color: "#6B7280" }}>
                {searchQuery?.trim() ? "No movies found" : "Search for a movie"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};
export default Search;
