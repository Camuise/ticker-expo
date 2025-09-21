import React, { useEffect, useRef } from "react";
import { TextStyle, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

interface IOSNumericTextProps {
  value: number;
  style?: TextStyle;
  fontSize?: number;
}

// This component creates a digit-by-digit animation similar to iOS 17's contentTransition(.numericText())
export default function IOSNumericText({
  value,
  style,
  fontSize = 36,
}: IOSNumericTextProps) {
  const valueString = value.toString();
  const digits = valueString.split("");

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {digits.map((digit, index) => (
        <AnimatedDigit
          key={`${index}-${digits.length}`} // Key includes length to handle changing digit counts
          digit={parseInt(digit)}
          style={style}
          fontSize={fontSize}
        />
      ))}
    </View>
  );
}

interface AnimatedDigitProps {
  digit: number;
  style?: TextStyle;
  fontSize: number;
}

function AnimatedDigit({ digit, style, fontSize }: AnimatedDigitProps) {
  const animatedValue = useSharedValue(digit);
  const previousDigit = useRef(digit);
  const direction = useSharedValue(0); // -1 for decrement, 1 for increment

  useEffect(() => {
    const prevDigit = previousDigit.current;

    // Determine direction of change
    if (digit > prevDigit) {
      direction.value = 1; // incrementing
    } else if (digit < prevDigit) {
      direction.value = -1; // decrementing
    } else {
      direction.value = 0; // no change
    }

    previousDigit.current = digit;

    // Animate to the new digit
    animatedValue.value = withSpring(digit, {
      damping: 25,
      stiffness: 300,
      mass: 1,
    });
  }, [digit, animatedValue, direction]);

  const animatedStyle = useAnimatedStyle(() => {
    const currentDigit = Math.round(animatedValue.value);
    const progress = Math.abs(animatedValue.value - currentDigit);

    // Use the direction to determine animation direction
    const translateY = interpolate(
      progress,
      [0, 0.5, 1],
      [0, direction.value * fontSize * 0.15, 0]
    );

    // Add a subtle scale effect
    const scale = interpolate(progress, [0, 0.5, 1], [1, 1.08, 1]);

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
          fontVariant: ["tabular-nums"], // Ensures consistent digit width
        },
      ]}
    >
      {Math.round(animatedValue.value)}
    </Animated.Text>
  );
}

// Alternative implementation with flip animation
export function FlipNumericText({
  value,
  style,
  fontSize = 36,
}: IOSNumericTextProps) {
  const animatedValue = useSharedValue(value);

  useEffect(() => {
    animatedValue.value = withTiming(value, {
      duration: 400,
      easing: Easing.out(Easing.exp),
    });
  }, [value, animatedValue]);

  const animatedStyle = useAnimatedStyle(() => {
    // Create a flip effect
    const rotateX = interpolate(
      animatedValue.value % 1,
      [0, 0.5, 1],
      [0, 90, 0]
    );

    const scale = interpolate(
      animatedValue.value % 1,
      [0, 0.5, 1],
      [1, 0.8, 1]
    );

    return {
      transform: [
        { perspective: 1000 },
        { rotateX: `${rotateX}deg` },
        { scale },
      ],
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
