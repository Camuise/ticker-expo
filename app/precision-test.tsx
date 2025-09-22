import FixedPreciseNumericText, {
  StableDigitNumericText,
} from "@/components/fixed-precise-numeric-text";
import PreciseIOSNumericText from "@/components/precise-ios-numeric-text";
import NumericTextTransition from "@/numeric-text-transition/src/NumericTextTransition";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PrecisionTestScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [counter, setCounter] = useState(90);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Precision Test
        </Text>
        <Text style={[styles.subtitle, { color: colors.text }]}>
          Fixed: Test 90→100→101 to see the improvement
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.testSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            🆕 NEW NumericTextTransition (Cross-Platform)
          </Text>
          <View
            style={[
              styles.numberDisplay,
              { backgroundColor: colors.cardBackground },
            ]}
          >
            <NumericTextTransition
              value={counter}
              textColor={colors.text}
              fontSize={64}
              fontWeight="bold"
            />
          </View>
        </View>

        <View style={styles.testSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            ✅ FIXED (Proper position tracking)
          </Text>
          <View
            style={[
              styles.numberDisplay,
              { backgroundColor: colors.cardBackground },
            ]}
          >
            <FixedPreciseNumericText
              value={counter}
              style={{ color: colors.text }}
              fontSize={64}
            />
          </View>
        </View>

        <View style={styles.testSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            � STABLE (Advanced state management)
          </Text>
          <View
            style={[
              styles.numberDisplay,
              { backgroundColor: colors.cardBackground },
            ]}
          >
            <StableDigitNumericText
              value={counter}
              style={{ color: colors.text }}
              fontSize={64}
            />
          </View>
        </View>

        <View style={styles.testSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            ❌ ORIGINAL (Has the bug)
          </Text>
          <View
            style={[
              styles.numberDisplay,
              { backgroundColor: colors.cardBackground },
            ]}
          >
            <PreciseIOSNumericText
              value={counter}
              style={{ color: colors.text }}
              fontSize={64}
            />
          </View>
        </View>
      </View>

      <View style={styles.controls}>
        <Text style={[styles.controlsTitle, { color: colors.text }]}>
          Test Scenarios:
        </Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.testButton, { backgroundColor: "#ff4444" }]}
            onPress={() => setCounter(90)} // Reset to 90
          >
            <Text style={styles.buttonText}>90</Text>
            <Text style={styles.buttonSubtext}>Start here</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.testButton, { backgroundColor: "#4285F4" }]}
            onPress={() => setCounter(100)} // 90 → 100 (length change)
          >
            <Text style={styles.buttonText}>100</Text>
            <Text style={styles.buttonSubtext}>Length change</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.testButton, { backgroundColor: "#34C759" }]}
            onPress={() => setCounter(101)} // 100 → 101 (should only animate last digit)
          >
            <Text style={styles.buttonText}>101</Text>
            <Text style={styles.buttonSubtext}>Last digit only</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.testButton, { backgroundColor: "#FF9500" }]}
            onPress={() => setCounter(111)} // 101 → 111 (middle digit)
          >
            <Text style={styles.buttonText}>111</Text>
            <Text style={styles.buttonSubtext}>Middle digit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.testButton, { backgroundColor: "#AF52DE" }]}
            onPress={() => setCounter(999)} // Big jump to test
          >
            <Text style={styles.buttonText}>999</Text>
            <Text style={styles.buttonSubtext}>All digits</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.testButton, { backgroundColor: "#00A693" }]}
            onPress={() => setCounter(1000)} // Length change again
          >
            <Text style={styles.buttonText}>1000</Text>
            <Text style={styles.buttonSubtext}>Length +1</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.resetButton, { backgroundColor: "#666" }]}
          onPress={() => setCounter(90)}
        >
          <Text style={styles.buttonText}>Reset to 90</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    textAlign: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  testSection: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
  numberDisplay: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  controls: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  controlsTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  testButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  resetButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  buttonSubtext: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 11,
    marginTop: 2,
  },
});
