import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export interface NumericTextTransitionProps {
  value: number;
  textColor?: string;
  fontSize?: number;
  fontWeight?: "regular" | "medium" | "semibold" | "bold" | "heavy" | "black";
  style?: any;
}

// Simple fallback component for non-iOS platforms
const AnimatedNumericText: React.FC<NumericTextTransitionProps> = ({
  value,
  textColor = "#000000",
  fontSize = 24,
  fontWeight = "regular",
  style,
}) => {
  const stringValue = Math.abs(value).toString();
  const isNegative = value < 0;

  return (
    <View style={[styles.container, style]}>
      {isNegative && (
        <Text
          style={{ color: textColor, fontSize, fontWeight: fontWeight as any }}
        >
          -
        </Text>
      )}
      {stringValue.split("").map((digit, index) => (
        <AnimatedDigit
          key={`${stringValue.length - index}`}
          digit={parseInt(digit)}
          textColor={textColor}
          fontSize={fontSize}
          fontWeight={fontWeight}
        />
      ))}
    </View>
  );
};

interface AnimatedDigitProps {
  digit: number;
  textColor: string;
  fontSize: number;
  fontWeight: string;
}

const AnimatedDigit: React.FC<AnimatedDigitProps> = ({
  digit,
  textColor,
  fontSize,
  fontWeight,
}) => {
  const animatedValue = useSharedValue(digit);
  const displayDigit = useSharedValue(digit);

  React.useEffect(() => {
    if (digit !== displayDigit.value) {
      animatedValue.value = withTiming(
        digit,
        {
          duration: 300,
          easing: Easing.out(Easing.cubic),
        },
        (finished) => {
          if (finished) {
            runOnJS(() => {
              displayDigit.value = digit;
            })();
          }
        }
      );
    }
  }, [digit, animatedValue, displayDigit]);

  const animatedStyle = useAnimatedStyle(() => {
    const translateY =
      (animatedValue.value - displayDigit.value) * -fontSize * 0.1;
    const opacity =
      1 - Math.abs(animatedValue.value - displayDigit.value) * 0.5;

    return {
      transform: [{ translateY }],
      opacity: Math.max(0.1, opacity),
    };
  });

  return (
    <View style={[styles.digitContainer, { height: fontSize }]}>
      <Animated.Text
        style={[
          styles.digitText,
          { color: textColor, fontSize, fontWeight: fontWeight as any },
          animatedStyle,
        ]}
      >
        {digit}
      </Animated.Text>
    </View>
  );
};

// Main component that conditionally renders native or fallback
const NumericTextTransition: React.FC<NumericTextTransitionProps> = (props) => {
  // Always use fallback for now - native module can be added later
  if (Platform.OS === "ios") {
    // TODO: Add native iOS implementation when module is properly configured
    // For now, use the fallback implementation
  }

  // Use animated implementation for all platforms
  return <AnimatedNumericText {...props} />;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  digitContainer: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 20,
  },
  digitText: {
    fontVariant: ["tabular-nums"],
    textAlign: "center",
  },
});

export default NumericTextTransition;
