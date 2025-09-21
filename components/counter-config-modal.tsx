import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export interface CounterConfig {
  name: string;
  value: number;
  step: number;
  hasGoal: boolean;
  goal?: number;
  hasReset: boolean;
  resetValue?: number;
  resetFrequency: "never" | "daily" | "weekly" | "monthly";
  color: string;
}

interface CounterConfigModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (config: CounterConfig) => void;
  initialConfig?: Partial<CounterConfig>;
}

const PRESET_COLORS = [
  "#4285F4", // Blue
  "#00A693", // Teal
  "#FF9500", // Orange
  "#34C759", // Green
  "#AF52DE", // Purple
  "#FF3B30", // Red
  "#FFCC00", // Yellow
  "#007AFF", // Light Blue
  "#FF2D92", // Pink
  "#5856D6", // Indigo
  "#8E8E93", // Gray
  "#000000", // Black
];

export default function CounterConfigModal({
  visible,
  onClose,
  onSave,
  initialConfig,
}: CounterConfigModalProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const [config, setConfig] = useState<CounterConfig>({
    name: initialConfig?.name || "",
    value: initialConfig?.value || 0,
    step: initialConfig?.step || 1,
    hasGoal: initialConfig?.hasGoal || false,
    goal: initialConfig?.goal,
    hasReset: initialConfig?.hasReset || false,
    resetValue: initialConfig?.resetValue,
    resetFrequency: initialConfig?.resetFrequency || "never",
    color: initialConfig?.color || PRESET_COLORS[0],
  });

  const [customColor, setCustomColor] = useState("");
  const [showCustomColor, setShowCustomColor] = useState(false);

  const handleSave = () => {
    if (!config.name.trim()) {
      Alert.alert("Error", "Please enter a counter name");
      return;
    }

    if (config.hasGoal && (!config.goal || config.goal <= 0)) {
      Alert.alert("Error", "Please enter a valid goal value");
      return;
    }

    if (
      config.hasReset &&
      (config.resetValue === undefined || config.resetValue < 0)
    ) {
      Alert.alert("Error", "Please enter a valid reset value");
      return;
    }

    const finalColor =
      showCustomColor && customColor ? customColor : config.color;

    onSave({
      ...config,
      color: finalColor,
    });

    // Reset form
    setConfig({
      name: "",
      value: 0,
      step: 1,
      hasGoal: false,
      goal: undefined,
      hasReset: false,
      resetValue: undefined,
      resetFrequency: "never",
      color: PRESET_COLORS[0],
    });
    setCustomColor("");
    setShowCustomColor(false);
    onClose();
  };

  const handleCancel = () => {
    // Reset form
    setConfig({
      name: initialConfig?.name || "",
      value: initialConfig?.value || 0,
      step: initialConfig?.step || 1,
      hasGoal: initialConfig?.hasGoal || false,
      goal: initialConfig?.goal,
      hasReset: initialConfig?.hasReset || false,
      resetValue: initialConfig?.resetValue,
      resetFrequency: initialConfig?.resetFrequency || "never",
      color: initialConfig?.color || PRESET_COLORS[0],
    });
    setCustomColor("");
    setShowCustomColor(false);
    onClose();
  };

  const isValidHexColor = (color: string) => {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleCancel}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <TouchableOpacity onPress={handleCancel}>
            <Text style={[styles.cancelButton, { color: "#ff4444" }]}>
              Cancel
            </Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>
            New Counter
          </Text>
          <TouchableOpacity onPress={handleSave}>
            <Text style={[styles.saveButton, { color: "#ff4444" }]}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Counter Name */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Name
            </Text>
            <TextInput
              style={[
                styles.textInput,
                {
                  backgroundColor: colors.cardBackground,
                  color: colors.text,
                  borderColor: colors.border,
                },
              ]}
              value={config.name}
              onChangeText={(name) => setConfig({ ...config, name })}
              placeholder="Counter name"
              placeholderTextColor={colors.tabIconDefault}
              autoFocus
            />
          </View>

          {/* Initial Value */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Initial Value
            </Text>
            <TextInput
              style={[
                styles.textInput,
                {
                  backgroundColor: colors.cardBackground,
                  color: colors.text,
                  borderColor: colors.border,
                },
              ]}
              value={config.value.toString()}
              onChangeText={(text) => {
                const value = parseInt(text) || 0;
                setConfig({ ...config, value });
              }}
              placeholder="0"
              placeholderTextColor={colors.tabIconDefault}
              keyboardType="numeric"
            />
          </View>

          {/* Step */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Step
            </Text>
            <Text
              style={[
                styles.sectionDescription,
                { color: colors.tabIconDefault },
              ]}
            >
              How much to increment/decrement by
            </Text>
            <TextInput
              style={[
                styles.textInput,
                {
                  backgroundColor: colors.cardBackground,
                  color: colors.text,
                  borderColor: colors.border,
                },
              ]}
              value={config.step.toString()}
              onChangeText={(text) => {
                const step = parseInt(text) || 1;
                setConfig({ ...config, step: Math.max(1, step) });
              }}
              placeholder="1"
              placeholderTextColor={colors.tabIconDefault}
              keyboardType="numeric"
            />
          </View>

          {/* Goal */}
          <View style={styles.section}>
            <View style={styles.toggleRow}>
              <View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Goal
                </Text>
                <Text
                  style={[
                    styles.sectionDescription,
                    { color: colors.tabIconDefault },
                  ]}
                >
                  Set a target value to reach
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.toggle,
                  {
                    backgroundColor: config.hasGoal ? "#ff4444" : colors.border,
                  },
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setConfig({ ...config, hasGoal: !config.hasGoal });
                }}
              >
                <View
                  style={[
                    styles.toggleThumb,
                    {
                      backgroundColor: "white",
                      transform: [{ translateX: config.hasGoal ? 20 : 2 }],
                    },
                  ]}
                />
              </TouchableOpacity>
            </View>
            {config.hasGoal && (
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: colors.cardBackground,
                    color: colors.text,
                    borderColor: colors.border,
                    marginTop: 12,
                  },
                ]}
                value={config.goal?.toString() || ""}
                onChangeText={(text) => {
                  const goal = parseInt(text) || undefined;
                  setConfig({ ...config, goal });
                }}
                placeholder="Goal value"
                placeholderTextColor={colors.tabIconDefault}
                keyboardType="numeric"
              />
            )}
          </View>

          {/* Reset */}
          <View style={styles.section}>
            <View style={styles.toggleRow}>
              <View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Auto Reset
                </Text>
                <Text
                  style={[
                    styles.sectionDescription,
                    { color: colors.tabIconDefault },
                  ]}
                >
                  Automatically reset counter to a value
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.toggle,
                  {
                    backgroundColor: config.hasReset
                      ? "#ff4444"
                      : colors.border,
                  },
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setConfig({ ...config, hasReset: !config.hasReset });
                }}
              >
                <View
                  style={[
                    styles.toggleThumb,
                    {
                      backgroundColor: "white",
                      transform: [{ translateX: config.hasReset ? 20 : 2 }],
                    },
                  ]}
                />
              </TouchableOpacity>
            </View>

            {config.hasReset && (
              <View style={styles.resetOptions}>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: colors.cardBackground,
                      color: colors.text,
                      borderColor: colors.border,
                      marginTop: 12,
                    },
                  ]}
                  value={config.resetValue?.toString() || ""}
                  onChangeText={(text) => {
                    const resetValue = parseInt(text) || 0;
                    setConfig({ ...config, resetValue });
                  }}
                  placeholder="Reset to value"
                  placeholderTextColor={colors.tabIconDefault}
                  keyboardType="numeric"
                />

                <Text
                  style={[
                    styles.sectionTitle,
                    { color: colors.text, marginTop: 16, marginBottom: 8 },
                  ]}
                >
                  Reset Frequency
                </Text>
                <View style={styles.frequencyOptions}>
                  {["never", "daily", "weekly", "monthly"].map((frequency) => (
                    <TouchableOpacity
                      key={frequency}
                      style={[
                        styles.frequencyOption,
                        {
                          backgroundColor:
                            config.resetFrequency === frequency
                              ? "#ff4444"
                              : colors.cardBackground,
                          borderColor: colors.border,
                        },
                      ]}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setConfig({
                          ...config,
                          resetFrequency: frequency as any,
                        });
                      }}
                    >
                      <Text
                        style={[
                          styles.frequencyText,
                          {
                            color:
                              config.resetFrequency === frequency
                                ? "white"
                                : colors.text,
                          },
                        ]}
                      >
                        {frequency.charAt(0).toUpperCase() + frequency.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View>

          {/* Color */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Color
            </Text>
            <View style={styles.colorGrid}>
              {PRESET_COLORS.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorOption,
                    {
                      backgroundColor: color,
                      borderColor:
                        config.color === color ? colors.text : "transparent",
                      borderWidth: config.color === color ? 3 : 0,
                    },
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setConfig({ ...config, color });
                    setShowCustomColor(false);
                  }}
                >
                  {config.color === color && (
                    <IconSymbol name="checkmark" size={20} color="white" />
                  )}
                </TouchableOpacity>
              ))}

              {/* Custom Color Option */}
              <TouchableOpacity
                style={[
                  styles.colorOption,
                  styles.customColorOption,
                  {
                    backgroundColor:
                      showCustomColor && isValidHexColor(customColor)
                        ? customColor
                        : colors.cardBackground,
                    borderColor: showCustomColor ? colors.text : colors.border,
                    borderWidth: showCustomColor ? 3 : 1,
                  },
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setShowCustomColor(!showCustomColor);
                }}
              >
                <IconSymbol
                  name="eyedropper"
                  size={20}
                  color={
                    showCustomColor && isValidHexColor(customColor)
                      ? "white"
                      : colors.text
                  }
                />
              </TouchableOpacity>
            </View>

            {showCustomColor && (
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: colors.cardBackground,
                    color: colors.text,
                    borderColor: colors.border,
                    marginTop: 12,
                  },
                ]}
                value={customColor}
                onChangeText={(text) => {
                  setCustomColor(text);
                  if (isValidHexColor(text)) {
                    setConfig({ ...config, color: text });
                  }
                }}
                placeholder="#FF0000"
                placeholderTextColor={colors.tabIconDefault}
                autoCapitalize="characters"
              />
            )}
          </View>

          {/* Preview */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Preview
            </Text>
            <View
              style={[
                styles.preview,
                {
                  backgroundColor:
                    showCustomColor && isValidHexColor(customColor)
                      ? customColor
                      : config.color,
                },
              ]}
            >
              <Text style={[styles.previewTitle, { color: "white" }]}>
                {config.name || "Counter Name"}
              </Text>
              <Text style={[styles.previewValue, { color: "white" }]}>
                {config.value}
              </Text>
              {config.hasGoal && config.goal && (
                <Text style={[styles.previewGoal, { color: "white" }]}>
                  Goal: {config.goal}
                </Text>
              )}
            </View>
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  cancelButton: {
    fontSize: 17,
    fontWeight: "600",
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
  },
  saveButton: {
    fontSize: 17,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 14,
    marginBottom: 12,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    paddingHorizontal: 2,
    justifyContent: "center",
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  resetOptions: {
    marginTop: 8,
  },
  frequencyOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  frequencyOption: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  frequencyText: {
    fontSize: 14,
    fontWeight: "500",
  },
  colorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 8,
  },
  colorOption: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  customColorOption: {
    borderWidth: 1,
    borderStyle: "dashed",
  },
  preview: {
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginTop: 8,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  previewValue: {
    fontSize: 32,
    fontWeight: "bold",
  },
  previewGoal: {
    fontSize: 14,
    marginTop: 4,
    opacity: 0.9,
  },
  bottomSpacer: {
    height: 40,
  },
});
