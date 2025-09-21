import Counter from "@/components/counter";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CounterData {
  id: string;
  title: string;
  count: number;
  backgroundColor: string;
}

const COUNTER_COLORS = [
  "#4285F4", // Blue
  "#00A693", // Teal
  "#FF9500", // Orange
  "#34C759", // Green
  "#AF52DE", // Purple
  "#FF3B30", // Red
  "#FFCC00", // Yellow
  "#007AFF", // Light Blue
];

export default function CountersScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const [counters, setCounters] = useState<CounterData[]>([
    { id: "1", title: "Water", count: 0, backgroundColor: COUNTER_COLORS[0] },
    {
      id: "2",
      title: "Caprisun",
      count: 0,
      backgroundColor: COUNTER_COLORS[1],
    },
    { id: "3", title: "Chips", count: 0, backgroundColor: COUNTER_COLORS[2] },
  ]);

  const addNewCounter = () => {
    const counterNames = [
      "Coffee",
      "Exercise",
      "Reading",
      "Steps",
      "Calories",
      "Meditation",
      "Books",
      "Movies",
    ];
    const randomName =
      counterNames[Math.floor(Math.random() * counterNames.length)];
    const randomColor =
      COUNTER_COLORS[Math.floor(Math.random() * COUNTER_COLORS.length)];

    const newCounter: CounterData = {
      id: Date.now().toString(),
      title: randomName,
      count: 0,
      backgroundColor: randomColor,
    };

    setCounters([...counters, newCounter]);
  };

  const incrementCounter = (id: string) => {
    setCounters(
      counters.map((counter) =>
        counter.id === id ? { ...counter, count: counter.count + 1 } : counter
      )
    );
  };

  const decrementCounter = (id: string) => {
    setCounters(
      counters.map((counter) =>
        counter.id === id
          ? { ...counter, count: Math.max(0, counter.count - 1) }
          : counter
      )
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* App Bar */}
      <View style={[styles.appBar, { backgroundColor: colors.background }]}>
        <Text style={[styles.appBarTitle, { color: colors.text }]}>
          Counters
        </Text>
        <View style={styles.appBarButtons}>
          <Link href="/precision-test" asChild>
            <TouchableOpacity
              style={[styles.demoButton, { backgroundColor: "#AF52DE" }]}
            >
              <IconSymbol name="target" size={20} color="white" />
            </TouchableOpacity>
          </Link>
          <Link href="/animation-demo" asChild>
            <TouchableOpacity
              style={[styles.demoButton, { backgroundColor: "#34C759" }]}
            >
              <IconSymbol name="play.circle" size={20} color="white" />
            </TouchableOpacity>
          </Link>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: "#ff4444" }]}
            onPress={addNewCounter}
          >
            <IconSymbol name="plus" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Counter List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {counters.map((counter) => (
          <Counter
            key={counter.id}
            title={counter.title}
            count={counter.count}
            backgroundColor={counter.backgroundColor}
            onIncrement={() => incrementCounter(counter.id)}
            onDecrement={() => decrementCounter(counter.id)}
          />
        ))}

        {counters.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              No counters yet. Tap the + button to add your first counter!
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  appBarTitle: {
    fontSize: 28,
    fontWeight: "bold",
  },
  appBarButtons: {
    flexDirection: "row",
    gap: 8,
  },
  demoButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
    opacity: 0.6,
  },
});
