import React from "react";
import { StyleSheet, Image } from "react-native";
import { Card, Text } from "react-native-paper";
import { scale, verticalScale } from "react-native-size-matters";
import { fonts } from "../constants/fonts";

interface WeatherCardProps {
  time?: string;
  icon: string;
  temperature: string;
  condition: string;
}

export default function WeatherCard({
  time,
  icon,
  temperature,
  condition,
}: WeatherCardProps) {

  return (
    <Card style={[styles.card]}>
      <Card.Content>
        <Text style={[styles.title]}>{time}</Text>
        <Text style={[styles.text]}>{temperature}</Text>
        <Image source={{ uri: icon }} style={styles.weatherIconHour} />
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 4,
    marginHorizontal: 10,
    width: 100,
    height: 150,
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontFamily: fonts.bold,
    marginBottom: verticalScale(10),
    alignSelf: "center",
  },
  text: {
    fontSize: 12,
    fontFamily: fonts.bold,
    alignSelf: "center",
  },
  weatherIconHour: {
    width: scale(30),
    height: scale(30),
    alignSelf: "center",
  },
});
