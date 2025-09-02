import {
  Image,
  View,
  SafeAreaView,
  FlatList,
  ScrollView,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import React, { useState, useCallback } from "react";
import type { StackNavigationProp } from "@react-navigation/stack";
import {
  ActivityIndicator,
  Button,
  Card,
  Icon,
  Text,
  Searchbar,
  Snackbar,
} from "react-native-paper";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import {
  fetchWeatherData,
  clearWeatherData,
} from "../../features/weatherSlice";
import dayjs from "dayjs";
import WeatherCard from "../../components/WeatherCard";
import { styles } from "./Home.styles";

type WeatherStatItemType = {
  iconSource: string;
  statValue: string;
  statInfo: string;
};
type RootStackParamList = {
  Home: undefined;
  AboutCreator: undefined;
  LocationPage: undefined;
};

const WeatherStatItem: React.FC<WeatherStatItemType> = ({
  iconSource,
  statValue,
  statInfo,
}) => (
  <View style={styles.weatherStateContainer}>
    <Icon size={20} source={iconSource} />
    <Text style={styles.statValue}>{statValue}</Text>
    <Text style={styles.statLabel}>{statInfo}</Text>
  </View>
);

const Home = () => {
  const { data, status } = useSelector((state: RootState) => state.weather);
  const dispatch = useDispatch<AppDispatch>();
  const [city, setCity] = useState("");
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [selectedTab, setSelectedTab] = useState<
    "today" | "tomorrow" | "forecast"
  >("today");

  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const location = data?.location;
  const currentData = data?.current;
  const forecastData = data?.forecast.forecastday;
  const chanceOfRain = forecastData?.[0]?.day?.daily_chance_of_rain ?? "";

  const handleSubmitSearch = useCallback(() => {
    if (city.trim().length > 3) {
      dispatch(fetchWeatherData(city));
    } else {
      setSnackbarVisible(true);
    }
  }, [city, dispatch]);

  const handleClear = useCallback(() => {
    setCity("");
    dispatch(clearWeatherData());
  }, [dispatch]);

  // --- STATUS STATES ---
  if (status === "loading") {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator animating={true} size="large" />
        <Text style={styles.loadingText}>Fetching weather data...</Text>
      </View>
    );
  }

  if (status === "failed") {
    return (
      <View style={styles.centerContainer}>
        <Image
          source={require("../../assets/images/error.png")}
          style={styles.illustration}
        />
        <Text style={styles.stateMessages2}>
          Oops! Something went wrong.{"\n"}Try another city.
        </Text>
        <View style={styles.extraInfo}>
          <Text style={styles.extraInfoText2}>
            This is a student project – occasional errors may happen.
          </Text>
        </View>
        {/* ✅ Go Back button */}
        <Button
          mode="contained"
          onPress={handleClear}
          style={{ marginTop: 20 }}
        >
          Go Back
        </Button>
      </View>
    );
  }

  const { width } = Dimensions.get("window");
  const numColumns = Math.min(4, Math.floor(width / 95));

  // --- MAIN UI ---
  return (
    <SafeAreaView style={styles.flexOne}>
      <View style={styles.overlayContent}>
        {/* Navbar */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Free World 🌍</Text>
          <Button
            icon="map-marker"
            mode="text"
            onPress={() => navigation.navigate("LocationPage")}
            textColor="#fff"
          >
            Location
          </Button>
          <Button
            icon="account"
            mode="text"
            onPress={() => navigation.navigate("AboutCreator")}
            textColor="#fff"
          >
            About
          </Button>
        </View>

        {/* Search */}
        <View style={styles.searchSection}>
          <Searchbar
            value={city}
            placeholder="Search City... Warsaw, Berlin"
            onChangeText={setCity}
            onSubmitEditing={handleSubmitSearch}
            onClearIconPress={handleClear}
            style={styles.searchBar}
          />
        </View>

        {/* Scrollable Content */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Idle state */}
          {status === "idle" && (
            <View>
              <Text style={styles.stateMessages}>
                Welcome to Free World 🌍{"\n"}Search a city to get started!
              </Text>
              <View style={styles.extraInfo}>
                <Text style={styles.extraInfoText}>
                  This project is part of the{"\n"}
                  <Text style={{ fontWeight: "bold", color: "#fff" }}>
                    Mobile Devices Programming Languages
                  </Text>{" "}
                  course.
                  {"\n\n"}Created by:{" "}
                  <Text style={{ fontWeight: "bold", color: "#fff" }}>
                    Damirjon Fozilov
                  </Text>{" "}
                  (ID: 42170).
                </Text>
              </View>
            </View>
          )}

          {/* Success state */}
          {status === "succeeded" && (
            <>
              {/* Main + Stats Cards */}
              <View style={styles.cardsRow}>
                <Card style={styles.mainCard}>
                  <Card.Content>
                    <View style={styles.flexRow}>
                      <View style={styles.mainCardLeft}>
                        <Text style={styles.city}>{location?.name}</Text>
                        <Text style={styles.weatherTempStyle}>
                          {currentData?.temp_c
                            ? `${Math.floor(currentData.temp_c)}°C`
                            : ""}
                        </Text>
                        <Text style={styles.weatherCondition}>
                          {currentData?.condition?.text}
                        </Text>
                        <Text style={styles.date}>
                          {dayjs(location?.localtime).format(
                            "D MMM YYYY • hh:mm a"
                          )}
                        </Text>
                      </View>
                      <Image
                        source={{
                          uri: "https:" + currentData?.condition?.icon,
                        }}
                        style={styles.weatherIcon}
                      />
                    </View>
                  </Card.Content>
                </Card>

                <Card style={styles.statsCard}>
                  <View style={styles.statsGrid}>
                    <WeatherStatItem
                      iconSource="weather-windy"
                      statValue={
                        currentData?.wind_kph
                          ? `${Math.floor(currentData?.wind_kph)} kph`
                          : ""
                      }
                      statInfo="Wind"
                    />
                    <WeatherStatItem
                      iconSource="water-percent"
                      statValue={`${currentData?.humidity} %`}
                      statInfo="Humidity"
                    />
                    <WeatherStatItem
                      iconSource="weather-rainy"
                      statValue={`${chanceOfRain} %`}
                      statInfo="Rain"
                    />
                    <WeatherStatItem
                      iconSource="eye"
                      statValue={`${currentData?.vis_km} km`}
                      statInfo="Visibility"
                    />
                  </View>
                </Card>
              </View>

              {/* Tabs */}
              <View style={styles.tabBar}>
                {(["today", "tomorrow", "forecast"] as const).map((tab) => (
                  <Button
                    key={tab}
                    mode={selectedTab === tab ? "contained" : "outlined"}
                    onPress={() => setSelectedTab(tab)}
                    style={[
                      styles.tabButton,
                      selectedTab === tab && styles.activeTabButton,
                    ]}
                  >
                    {tab === "forecast" &&
                    forecastData &&
                    forecastData.length > 2
                      ? dayjs(forecastData[2]?.date).format("D MMM")
                      : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </Button>
                ))}
              </View>

              {/* Hourly Forecast */}
              <FlatList
                data={
                  (selectedTab === "today"
                    ? forecastData?.[0]?.hour
                    : selectedTab === "tomorrow"
                    ? forecastData?.[1]?.hour
                    : forecastData?.[2]?.hour) || []
                }
                keyExtractor={(item) => item.time}
                renderItem={({ item }) => (
                  <WeatherCard
                    time={item.time.split(" ")[1]}
                    temperature={`${Math.floor(item.temp_c)}°C`}
                    condition={item.condition.text}
                    icon={"https:" + item.condition.icon}
                  />
                )}
                numColumns={numColumns}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                }}
                contentContainerStyle={{
                  paddingHorizontal: 5,
                  paddingBottom: 20,
                  rowGap: 8,
                }}
              />

              <Text style={styles.footerNote}>
                Mobile Devices Programming Languages Project{"\n"}
                Damirjon Fozilov • Student ID: 42170
              </Text>

              {/* ✅ Go Main button */}
              <Button
                mode="outlined"
                onPress={handleClear}
                style={{ marginTop: 20 }}
              >
                Go Main
              </Button>
            </>
          )}
        </ScrollView>

        {/* Snackbar */}
        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={2000}
        >
          Please enter at least 4 characters
        </Snackbar>
      </View>
    </SafeAreaView>
  );
};

export default Home;
