import React, { useEffect, useRef } from "react";
import { TextStyle, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface PreciseIOSNumericTextProps {
  value: number;
  style?: TextStyle;
  fontSize?: number;
}

// This component animates only the digits that actually change
export default function PreciseIOSNumericText({
  value,
  style,
  fontSize = 36,
}: PreciseIOSNumericTextProps) {
  const previousValue = useRef(value);
  const valueString = value.toString();
  const previousValueString = previousValue.current.toString();

  // Pad strings to same length for comparison
  const maxLength = Math.max(valueString.length, previousValueString.length);
  const currentPadded = valueString.padStart(maxLength, "0");
  const previousPadded = previousValueString.padStart(maxLength, "0");

  // Update the ref after processing
  useEffect(() => {
    previousValue.current = value;
  }, [value]);

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {currentPadded.split("").map((digit, index) => {
        const prevDigit = previousPadded[index] || "0";
        const hasChanged = digit !== prevDigit;
        const direction =
          parseInt(digit) > parseInt(prevDigit)
            ? 1
            : parseInt(digit) < parseInt(prevDigit)
            ? -1
            : 0;

        return (
          <PreciseAnimatedDigit
            key={`${index}-${maxLength}`}
            digit={parseInt(digit)}
            hasChanged={hasChanged}
            direction={direction}
            style={style}
            fontSize={fontSize}
            isLeadingZero={index < maxLength - valueString.length}
          />
        );
      })}
    </View>
  );
}

interface PreciseAnimatedDigitProps {
  digit: number;
  hasChanged: boolean;
  direction: number;
  style?: TextStyle;
  fontSize: number;
  isLeadingZero: boolean;
}

function PreciseAnimatedDigit({
  digit,
  hasChanged,
  direction,
  style,
  fontSize,
  isLeadingZero,
}: PreciseAnimatedDigitProps) {
  const animationProgress = useSharedValue(0);
  const digitValue = useSharedValue(digit);

  useEffect(() => {
    digitValue.value = digit;

    if (hasChanged) {
      // Reset and start animation only if this digit changed
      animationProgress.value = 0;
      animationProgress.value = withSpring(1, {
        damping: 25,
        stiffness: 300,
        mass: 1,
      });
    }
  }, [digit, hasChanged, animationProgress, digitValue]);

  const animatedStyle = useAnimatedStyle(() => {
    if (!hasChanged) {
      // No animation for unchanged digits
      return {
        transform: [{ translateY: 0 }, { scale: 1 }],
      };
    }

    // Only animate if this digit changed
    const translateY = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [0, direction * fontSize * -0.15, 0] // Negative for up movement when incrementing
    );

    const scale = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [1, 1.1, 1]
    );

    return {
      transform: [{ translateY }, { scale }],
    };
  });

  // Don't render leading zeros
  if (isLeadingZero) {
    return null;
  }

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

// Alternative version with more sophisticated digit change detection
export function SmartDigitNumericText({
  value,
  style,
  fontSize = 36,
}: PreciseIOSNumericTextProps) {
  const previousValue = useRef(value);
  const changeTimestamp = useRef(Date.now());

  const valueString = value.toString();

  // Detect which positions have changed
  const changes = useRef<{
    [key: number]: { from: number; to: number; direction: number };
  }>({});

  useEffect(() => {
    const current = value.toString();
    const previous = previousValue.current.toString();
    const maxLen = Math.max(current.length, previous.length);

    // Clear previous changes
    changes.current = {};

    // Analyze changes
    for (let i = 0; i < maxLen; i++) {
      const currentDigit = current[current.length - 1 - i] || "0";
      const previousDigit = previous[previous.length - 1 - i] || "0";

      if (currentDigit !== previousDigit) {
        const from = parseInt(previousDigit);
        const to = parseInt(currentDigit);
        changes.current[i] = {
          from,
          to,
          direction: to > from ? 1 : -1,
        };
      }
    }

    previousValue.current = value;
    changeTimestamp.current = Date.now();
  }, [value]);

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {valueString.split("").map((digit, index) => {
        const positionFromRight = valueString.length - 1 - index;
        const change = changes.current[positionFromRight];
        const hasChanged = !!change;
        const direction = change?.direction || 0;

        return (
          <SmartAnimatedDigit
            key={`${index}-${valueString.length}-${changeTimestamp.current}`}
            digit={parseInt(digit)}
            hasChanged={hasChanged}
            direction={direction}
            style={style}
            fontSize={fontSize}
          />
        );
      })}
    </View>
  );
}

interface SmartAnimatedDigitProps {
  digit: number;
  hasChanged: boolean;
  direction: number;
  style?: TextStyle;
  fontSize: number;
}

function SmartAnimatedDigit({
  digit,
  hasChanged,
  direction,
  style,
  fontSize,
}: SmartAnimatedDigitProps) {
  const animationProgress = useSharedValue(hasChanged ? 0 : 1);

  useEffect(() => {
    if (hasChanged) {
      animationProgress.value = 0;
      animationProgress.value = withSpring(1, {
        damping: 30,
        stiffness: 400,
        mass: 0.8,
      });
    }
  }, [hasChanged, animationProgress]);

  const animatedStyle = useAnimatedStyle(() => {
    if (!hasChanged) {
      return {
        transform: [{ translateY: 0 }, { scale: 1 }],
      };
    }

    const translateY = interpolate(
      animationProgress.value,
      [0, 0.6, 1],
      [0, direction * fontSize * -0.12, 0]
    );

    const scale = interpolate(
      animationProgress.value,
      [0, 0.4, 1],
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
      {digit}
    </Animated.Text>
  );
}
