import * as Haptics from "expo-haptics";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import FixedPreciseNumericText from "./fixed-precise-numeric-text";

interface CounterProps {
  title: string;
  count: number;
  backgroundColor: string;
  onIncrement: () => void;
  onDecrement: () => void;
}

export default function Counter({
  title,
  count,
  backgroundColor,
  onIncrement,
  onDecrement,
}: CounterProps) {
  // Use white text for dark backgrounds, dark text for light backgrounds
  const isLightBackground = ["#FFCC00", "#FF9500", "#34C759"].includes(
    backgroundColor
  );
  const textColor = isLightBackground ? "#000" : "#fff";
  const buttonBackgroundColor = isLightBackground
    ? "rgba(0,0,0,0.1)"
    : "rgba(255,255,255,0.2)";
  const buttonTextColor = textColor;

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: textColor }]}>{title}</Text>
      </View>

      <View style={styles.counterContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: buttonBackgroundColor }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onDecrement();
          }}
        >
          <Text style={[styles.buttonText, { color: buttonTextColor }]}>−</Text>
        </TouchableOpacity>

        <View style={styles.countContainer}>
          <FixedPreciseNumericText
            value={count}
            style={{ color: textColor }}
            fontSize={36}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: buttonBackgroundColor }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            onIncrement();
          }}
        >
          <Text style={[styles.buttonText, { color: buttonTextColor }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
  },
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  button: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  countContainer: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
  },
});
