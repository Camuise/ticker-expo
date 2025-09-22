import Counter from "@/components/counter";
import CounterConfigModal, {
  CounterConfig,
} from "@/components/counter-config-modal";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { SimpleStorage } from "@/utils/storage";
import { Link } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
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
  step: number;
  hasGoal: boolean;
  goal?: number;
  hasReset: boolean;
  resetValue?: number;
  resetFrequency: "never" | "daily" | "weekly" | "monthly";
  lastResetDate?: Date;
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

const STORAGE_KEY = "@counters_data";

export default function CountersScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [counters, setCounters] = useState<CounterData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const processAutoResets = useCallback(
    (counters: CounterData[]): CounterData[] => {
      const now = new Date();

      return counters.map((counter) => {
        if (!counter.hasReset || counter.resetFrequency === "never") {
          return counter;
        }

        const lastReset = counter.lastResetDate
          ? new Date(counter.lastResetDate)
          : new Date(0);
        let shouldReset = false;

        switch (counter.resetFrequency) {
          case "daily":
            shouldReset =
              now.getDate() !== lastReset.getDate() ||
              now.getMonth() !== lastReset.getMonth() ||
              now.getFullYear() !== lastReset.getFullYear();
            break;
          case "weekly":
            const weekStart = new Date(now);
            weekStart.setDate(now.getDate() - now.getDay());
            weekStart.setHours(0, 0, 0, 0);
            shouldReset = lastReset < weekStart;
            break;
          case "monthly":
            shouldReset =
              now.getMonth() !== lastReset.getMonth() ||
              now.getFullYear() !== lastReset.getFullYear();
            break;
        }

        if (shouldReset) {
          return {
            ...counter,
            count: counter.resetValue || 0,
            lastResetDate: now,
          };
        }

        return counter;
      });
    },
    []
  );

  const loadCounters = useCallback(async () => {
    try {
      const savedCounters = await SimpleStorage.getItem(STORAGE_KEY);
      if (savedCounters) {
        const parsedCounters: CounterData[] = JSON.parse(savedCounters);

        // Process any auto-resets that should have happened
        const processedCounters = processAutoResets(parsedCounters);
        setCounters(processedCounters);
      } else {
        // Set default counters if no saved data
        setCounters([
          {
            id: "1",
            title: "Water",
            count: 0,
            backgroundColor: COUNTER_COLORS[0],
            step: 1,
            hasGoal: false,
            hasReset: false,
            resetFrequency: "never",
          },
          {
            id: "2",
            title: "Caprisun",
            count: 0,
            backgroundColor: COUNTER_COLORS[1],
            step: 1,
            hasGoal: false,
            hasReset: false,
            resetFrequency: "never",
          },
          {
            id: "3",
            title: "Chips",
            count: 0,
            backgroundColor: COUNTER_COLORS[2],
            step: 1,
            hasGoal: false,
            hasReset: false,
            resetFrequency: "never",
          },
        ]);
      }
    } catch (error) {
      console.error("Failed to load counters:", error);
    } finally {
      setIsLoading(false);
    }
  }, [processAutoResets]);

  const saveCounters = useCallback(async () => {
    try {
      await SimpleStorage.setItem(STORAGE_KEY, JSON.stringify(counters));
    } catch (error) {
      console.error("Failed to save counters:", error);
    }
  }, [counters]); // Load counters from storage on app start
  useEffect(() => {
    loadCounters();
  }, [loadCounters]);

  // Save counters whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveCounters();
    }
  }, [counters, isLoading, saveCounters]);

  const handleConfigSave = (config: CounterConfig) => {
    const newCounter: CounterData = {
      id: Date.now().toString(),
      title: config.name,
      count: config.value,
      backgroundColor: config.color,
      step: config.step,
      hasGoal: config.hasGoal,
      goal: config.goal,
      hasReset: config.hasReset,
      resetValue: config.resetValue,
      resetFrequency: config.resetFrequency,
    };

    setCounters([...counters, newCounter]);
  };

  const addNewCounter = () => {
    setShowConfigModal(true);
  };

  const incrementCounter = (id: string) => {
    setCounters(
      counters.map((counter) => {
        if (counter.id === id) {
          const newCount = counter.count + counter.step;
          return { ...counter, count: newCount };
        }
        return counter;
      })
    );
  };

  const decrementCounter = (id: string) => {
    setCounters(
      counters.map((counter) => {
        if (counter.id === id) {
          const newCount = Math.max(0, counter.count - counter.step);
          return { ...counter, count: newCount };
        }
        return counter;
      })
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
            step={counter.step}
            hasGoal={counter.hasGoal}
            goal={counter.goal}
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

      {/* Counter Configuration Modal */}
      <CounterConfigModal
        visible={showConfigModal}
        onClose={() => setShowConfigModal(false)}
        onSave={handleConfigSave}
      />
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
