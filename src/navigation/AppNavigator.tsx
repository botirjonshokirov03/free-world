import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Home } from "../screens";
import AboutCreator from "../screens/AboutCreator";
import { Appbar } from "react-native-paper";

import { verticalScale } from "react-native-size-matters";
import { Platform } from "react-native";
import LocationPage from "../screens/LocationPage";

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerTitle: "" }}
      >
        <Stack.Screen
          name="Home"
          component={Home}
          options={{
            header: () => (
              <Appbar.Header
                style={{
                  marginTop: Platform.OS === "android" ? verticalScale(10) : 0,
                }}
              >
                <Appbar.Content title="" />
              </Appbar.Header>
            ),
          }}
        />
        <Stack.Screen name="AboutCreator" component={AboutCreator} />
          <Stack.Screen
    name="LocationPage"
    component={LocationPage}
    options={{ headerShown: false }}
  />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
