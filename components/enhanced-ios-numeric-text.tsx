import React, { useEffect, useRef } from "react";
import { TextStyle, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface EnhancedIOSNumericTextProps {
  value: number;
  style?: TextStyle;
  fontSize?: number;
}

// Enhanced version that handles any size number changes with proper directional animations
export default function EnhancedIOSNumericText({
  value,
  style,
  fontSize = 36,
}: EnhancedIOSNumericTextProps) {
  const previousValue = useRef(value);
  const animationProgress = useSharedValue(0);
  const direction = useSharedValue(0);

  useEffect(() => {
    const prevValue = previousValue.current;

    // Determine direction
    if (value > prevValue) {
      direction.value = 1; // incrementing
    } else if (value < prevValue) {
      direction.value = -1; // decrementing
    } else {
      direction.value = 0; // no change
    }

    previousValue.current = value;

    // Reset and animate progress
    animationProgress.value = 0;
    animationProgress.value = withSpring(1, {
      damping: 25,
      stiffness: 300,
      mass: 1,
    });
  }, [value, animationProgress, direction]);

  const animatedStyle = useAnimatedStyle(() => {
    // Create slide animation based on direction
    const translateY = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [0, direction.value * fontSize * -0.15, 0] // Negative for up movement when incrementing
    );

    // Scale effect
    const scale = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [1, 1.08, 1]
    );

    return {
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <Animated.Text
      style={[
        style,
        animatedStyle,
        {
          fontSize,
          fontWeight: "bold",
          fontVariant: ["tabular-nums"],
        },
      ]}
    >
      {value}
    </Animated.Text>
  );
}

// Alternative digit-by-digit version with better direction handling
export function DigitByDigitNumericText({
  value,
  style,
  fontSize = 36,
}: EnhancedIOSNumericTextProps) {
  const valueString = value.toString();
  const previousValueRef = useRef(value);

  // Determine overall direction for all digits
  const direction =
    value > previousValueRef.current
      ? 1
      : value < previousValueRef.current
      ? -1
      : 0;
  previousValueRef.current = value;

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {valueString.split("").map((digitChar, index) => (
        <EnhancedAnimatedDigit
          key={`${index}-${valueString.length}`}
          digit={parseInt(digitChar)}
          direction={direction}
          style={style}
          fontSize={fontSize}
        />
      ))}
    </View>
  );
}

interface EnhancedAnimatedDigitProps {
  digit: number;
  direction: number;
  style?: TextStyle;
  fontSize: number;
}

function EnhancedAnimatedDigit({
  digit,
  direction,
  style,
  fontSize,
}: EnhancedAnimatedDigitProps) {
  const animatedValue = useSharedValue(digit);
  const animationDirection = useSharedValue(direction);

  useEffect(() => {
    animationDirection.value = direction;
    animatedValue.value = withSpring(digit, {
      damping: 25,
      stiffness: 300,
      mass: 1,
    });
  }, [digit, direction, animatedValue, animationDirection]);

  const animatedStyle = useAnimatedStyle(() => {
    const currentDigit = Math.round(animatedValue.value);
    const progress = Math.abs(animatedValue.value - currentDigit);

    // Use the stored direction for consistent animation
    const translateY = interpolate(
      progress,
      [0, 0.5, 1],
      [0, animationDirection.value * fontSize * -0.12, 0]
    );

    const scale = interpolate(progress, [0, 0.5, 1], [1, 1.06, 1]);

    return {
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <Animated.Text
      style={[
        style,
        animatedStyle,
        {
          fontSize,
          fontWeight: "bold",
          fontVariant: ["tabular-nums"],
        },
      ]}
    >
      {digit}
    </Animated.Text>
  );
}
