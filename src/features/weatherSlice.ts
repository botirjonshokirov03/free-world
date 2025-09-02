import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import Constants from "expo-constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WeatherData, WeatherState } from "../types/weatherTypes";

interface LocationWeather {
  id: string;
  city: string;
  data: WeatherData | null;
}

const initialState: WeatherState & { savedLocations: LocationWeather[] } = {
  data: null,
  status: "idle",
  error: null,
  savedLocations: [],
};

const baseUrl = "https://api.weatherapi.com";
const apiKey = Constants.expoConfig?.extra?.weatherApiKey;

// Async thunk to fetch weather data by city
export const fetchWeatherData = createAsyncThunk(
  "weather/fetchWeatherData",
  async (city: string, { rejectWithValue }) => {
    if (!apiKey) {
      return rejectWithValue("API key missing");
    }

    try {
      const response = await axios.get(`${baseUrl}/v1/forecast.json`, {
        params: { key: apiKey, q: city, days: 3, aqi: "no", alerts: "no" },
      });
      return response.data as WeatherData;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.error?.message || "Failed");
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    addLocation: (state, action: PayloadAction<LocationWeather>) => {
      state.savedLocations.push(action.payload);
      AsyncStorage.setItem(
        "savedLocations",
        JSON.stringify(state.savedLocations)
      );
    },
    removeLocation: (state, action: PayloadAction<string>) => {
      state.savedLocations = state.savedLocations.filter(
        (loc) => loc.id !== action.payload
      );
      AsyncStorage.setItem(
        "savedLocations",
        JSON.stringify(state.savedLocations)
      );
    },
    loadLocations: (state, action: PayloadAction<LocationWeather[]>) => {
      state.savedLocations = action.payload;
    },
    clearWeatherData: (state) => {
      state.data = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherData.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload || null;
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed";
      });
  },
});

export const {
  addLocation,
  removeLocation,
  loadLocations,
  clearWeatherData,
} = weatherSlice.actions;

export default weatherSlice.reducer;
