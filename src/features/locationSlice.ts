import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  permissionGranted: boolean;
}

const initialState: LocationState = {
  latitude: null,
  longitude: null,
  permissionGranted: false,
};

const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {
    setLocation: (
      state,
      action: PayloadAction<{ latitude: number; longitude: number }>
    ) => {
      state.latitude = action.payload.latitude;
      state.longitude = action.payload.longitude;
      state.permissionGranted = true;
    },
    resetLocation: (state) => {
      state.latitude = null;
      state.longitude = null;
      state.permissionGranted = false;
    },
  },
});

export const { setLocation, resetLocation } = locationSlice.actions;
export default locationSlice.reducer;
