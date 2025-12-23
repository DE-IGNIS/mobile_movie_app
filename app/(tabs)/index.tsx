import SearchBar from "@/components/SearchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";
import { getTrendingMovies } from "@/services/appwrite";
import TrendingCard from "@/components/TrendingCard";

export default function Index() {
  // creating a hook
  const router = useRouter();

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(getTrendingMovies);

  const {
    data: movies,
    loading: moviesloading,
    error: moviesError,
  } = useFetch(() =>
    fetchMovies({
      query: "",
    })
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#030014",
      }}
    >
      <Image
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
        source={images.bg}
      />

      <ScrollView
        style={{
          flex: 1,
          paddingHorizontal: 16,
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image
          style={{
            width: 44,
            height: 36,
            marginTop: 64,
            marginBottom: 16,
            alignSelf: "center",
          }}
          source={icons.logo}
        />

        {moviesloading || trendingLoading ? (
          <ActivityIndicator size="large" color="#0000ff" style={{}} />
        ) : moviesError || trendingError ? (
          <Text>Error: {moviesError?.message || trendingError?.message}</Text>
        ) : (
          <View style={{ flex: 1, marginTop: 16 }}>
            <SearchBar
              onPress={() => router.push("/(tabs)/search")}
              placeholder="Search for a movie"
            />

            {trendingMovies && (
              <View
                style={{
                  marginTop: 40,
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    color: "white",
                    fontWeight: "bold",
                    marginTop: 20,
                    marginBottom: 12,
                  }}
                >
                  Trending
                </Text>
              </View>
            )}

            <>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
                style={{
                  marginBottom: 16,
                  marginTop: 12,
                }}
                data={trendingMovies}
                renderItem={({ item , index}) => (
                  <TrendingCard movie={item} index={index} />
                )}
                keyExtractor={(item) =>
                  item.movie_id?.toString() || Math.random().toString()
                }
              />
              <Text
                style={{
                  fontSize: 16,
                  color: "#FFFFFF",
                  fontWeight: "bold",
                  marginTop: 16,
                }}
              >
                Latest Movies
              </Text>
              <FlatList
                data={movies}
                renderItem={({ item }) => <MovieCard {...item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 10,
                }}
                style={{
                  marginTop: 6,
                  paddingBottom: 100,
                }}
                scrollEnabled={false}
              />
            </>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
