import AnimatedNumericText, {
  AnimatedNumericTextAdvanced,
} from "@/components/animated-numeric-text";
import EnhancedIOSNumericText, {
  DigitByDigitNumericText,
} from "@/components/enhanced-ios-numeric-text";
import FixedPreciseNumericText from "@/components/fixed-precise-numeric-text";
import IOSNumericText, { FlipNumericText } from "@/components/ios-numeric-text";
import PreciseIOSNumericText, {
  SmartDigitNumericText,
} from "@/components/precise-ios-numeric-text";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import NumericTextTransition from "@/numeric-text-transition/src/NumericTextTransition";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AnimationDemoScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [counter, setCounter] = useState(0);

  const DemoCard = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <View style={[styles.card, { backgroundColor: colors.cardBackground }]}>
      <Text style={[styles.cardTitle, { color: colors.text }]}>{title}</Text>
      <View style={styles.cardContent}>{children}</View>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Animation Demo
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.text }]}>
          iOS 17-style numeric animations
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <DemoCard title="🆕 New NumericTextTransition (iOS Native + Fallback)">
          <NumericTextTransition
            value={counter}
            textColor={colors.text}
            fontSize={48}
            fontWeight="bold"
          />
          <Text style={[styles.description, { color: colors.text }]}>
            Cross-platform: Native iOS SwiftUI
            .contentTransition(.numericText()) + Reanimated fallback
          </Text>
        </DemoCard>

        <DemoCard title="✅ FIXED Precise (Position-Based)">
          <FixedPreciseNumericText
            value={counter}
            style={{ color: colors.text }}
            fontSize={48}
          />
          <Text style={[styles.description, { color: colors.text }]}>
            Fixed digit position tracking. Handles 90→100→101 correctly!
          </Text>
        </DemoCard>

        <DemoCard title="🎯 Precise (Only Changed Digits)">
          <PreciseIOSNumericText
            value={counter}
            style={{ color: colors.text }}
            fontSize={48}
          />
          <Text style={[styles.description, { color: colors.text }]}>
            Original version with position bug. Test 90→100→101 to see issue.
          </Text>
        </DemoCard>

        <DemoCard title="🧠 Smart Digit Detection">
          <SmartDigitNumericText
            value={counter}
            style={{ color: colors.text }}
            fontSize={48}
          />
          <Text style={[styles.description, { color: colors.text }]}>
            Advanced position-based change detection with smoother animations.
          </Text>
        </DemoCard>

        <DemoCard title="Enhanced iOS Style (Better Direction)">
          <EnhancedIOSNumericText
            value={counter}
            style={{ color: colors.text }}
            fontSize={48}
          />
        </DemoCard>

        <DemoCard title="Digit-by-Digit Enhanced">
          <DigitByDigitNumericText
            value={counter}
            style={{ color: colors.text }}
            fontSize={48}
          />
        </DemoCard>

        <DemoCard title="iOS 17 Style (Original)">
          <IOSNumericText
            value={counter}
            style={{ color: colors.text }}
            fontSize={48}
          />
        </DemoCard>

        <DemoCard title="Flip Animation">
          <FlipNumericText
            value={counter}
            style={{ color: colors.text }}
            fontSize={48}
          />
        </DemoCard>

        <DemoCard title="Spring Scale Animation">
          <AnimatedNumericText
            value={counter}
            style={{ color: colors.text, fontSize: 48, fontWeight: "bold" }}
            useSpring={true}
          />
        </DemoCard>

        <DemoCard title="Advanced Slide Animation">
          <AnimatedNumericTextAdvanced
            value={counter}
            style={{ color: colors.text, fontSize: 48, fontWeight: "bold" }}
            useSpring={true}
          />
        </DemoCard>

        <DemoCard title="Timing Animation (No Spring)">
          <AnimatedNumericText
            value={counter}
            style={{ color: colors.text, fontSize: 48, fontWeight: "bold" }}
            useSpring={false}
            duration={200}
          />
        </DemoCard>
      </ScrollView>

      {/* Control Buttons */}
      <View style={[styles.controls, { backgroundColor: colors.background }]}>
        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#ff4444" }]}
          onPress={() => setCounter(Math.max(0, counter - 1))}
        >
          <Text style={styles.controlButtonText}>-1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#4285F4" }]}
          onPress={() => setCounter(counter + 1)}
        >
          <Text style={styles.controlButtonText}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#34C759" }]}
          onPress={() => setCounter(counter + 10)}
        >
          <Text style={styles.controlButtonText}>+10</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#FF9500" }]}
          onPress={() => setCounter(Math.floor(Math.random() * 999))}
        >
          <Text style={styles.controlButtonText}>Random</Text>
        </TouchableOpacity>
      </View>

      {/* Advanced Test Buttons */}
      <View
        style={[
          styles.controls,
          { backgroundColor: colors.background, paddingTop: 0 },
        ]}
      >
        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#AF52DE" }]}
          onPress={() => setCounter(100)}
        >
          <Text style={styles.controlButtonText}>→100</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#FFCC00" }]}
          onPress={() => setCounter(1000)}
        >
          <Text style={styles.controlButtonText}>→1000</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#00A693" }]}
          onPress={() => setCounter(9999)}
        >
          <Text style={styles.controlButtonText}>→9999</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, { backgroundColor: "#666" }]}
          onPress={() => setCounter(0)}
        >
          <Text style={styles.controlButtonText}>Reset</Text>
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
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  cardContent: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 80,
  },
  description: {
    fontSize: 12,
    textAlign: "center",
    opacity: 0.7,
    marginTop: 8,
    paddingHorizontal: 16,
  },
  controls: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  controlButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  controlButtonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
