import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as Location from "expo-location";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchWeatherData,
  addLocation,
  removeLocation,
  loadLocations,
} from "../features/weatherSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RootState } from "../store";

export default function LocationPage() {
  const dispatch = useDispatch<any>();
  const { savedLocations } = useSelector((state: RootState) => state.weather);
  const [manualCity, setManualCity] = useState("");

  useEffect(() => {
    const loadFromStorage = async () => {
      const stored = await AsyncStorage.getItem("savedLocations");
      if (stored) {
        dispatch(loadLocations(JSON.parse(stored)));
      }
    };
    loadFromStorage();
  }, []);

  const handleAllowLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permission denied. Please enable location in settings.");
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});
    const city = `${loc.coords.latitude},${loc.coords.longitude}`;
    const result = await dispatch(fetchWeatherData(city)).unwrap();

    dispatch(
      addLocation({
        id: Date.now().toString(),
        city,
        data: result,
      })
    );
  };

  const handleAddManual = async () => {
    if (!manualCity) return;
    const result = await dispatch(fetchWeatherData(manualCity)).unwrap();
    dispatch(
      addLocation({
        id: Date.now().toString(),
        city: manualCity,
        data: result,
      })
    );
    setManualCity("");
  };

  const renderCard = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.data?.location?.name}</Text>
      <Text style={styles.temp}>{item.data?.current?.temp_c}°C</Text>
      <Text style={styles.condition}>{item.data?.current?.condition?.text}</Text>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => dispatch(removeLocation(item.id))}
      >
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.heading}>🌤 My Weather Locations</Text>

      <TouchableOpacity style={styles.locationButton} onPress={handleAllowLocation}>
        <Text style={styles.locationButtonText}>Allow Location Access</Text>
      </TouchableOpacity>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={manualCity}
          onChangeText={setManualCity}
          placeholder="Enter city name"
        />
        <Button title="Add" onPress={handleAddManual} />
      </View>

      <FlatList
        data={savedLocations}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 50, backgroundColor: "#f9f9f9" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 16, textAlign: "center" },

  locationButton: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  locationButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  inputRow: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginRight: 8,
    backgroundColor: "#fff",
  },

  card: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  temp: { fontSize: 16, marginVertical: 4 },
  condition: { fontSize: 14, color: "#555" },

  removeButton: {
    marginTop: 8,
    padding: 6,
    borderRadius: 6,
    backgroundColor: "#ff4d4d",
    alignSelf: "flex-start",
  },
  removeText: { color: "white", fontWeight: "600" },
});
