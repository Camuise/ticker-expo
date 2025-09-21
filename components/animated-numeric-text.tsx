import React, { useEffect } from "react";
import { TextStyle } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

interface AnimatedNumericTextProps {
  value: number;
  style?: TextStyle;
  duration?: number;
  useSpring?: boolean;
}

export default function AnimatedNumericText({
  value,
  style,
  duration = 300,
  useSpring = true,
}: AnimatedNumericTextProps) {
  const animatedValue = useSharedValue(value);

  // Update the animated value when the prop changes
  useEffect(() => {
    if (useSpring) {
      // Use spring animation for iOS-like feel
      animatedValue.value = withSpring(value, {
        damping: 15,
        stiffness: 150,
        mass: 1,
      });
    } else {
      // Use timing animation for more controlled feel
      animatedValue.value = withTiming(value, {
        duration,
      });
    }
  }, [value, useSpring, duration, animatedValue]);

  const animatedStyle = useAnimatedStyle(() => {
    // Add subtle scale animation for visual feedback
    const scale = interpolate(
      animatedValue.value % 1,
      [0, 0.5, 1],
      [1, 1.05, 1]
    );

    return {
      transform: [{ scale }],
    };
  });

  return <Animated.Text style={[style, animatedStyle]}>{value}</Animated.Text>;
}

// Advanced implementation with slide animation similar to iOS 17
export function AnimatedNumericTextAdvanced({
  value,
  style,
  duration = 300,
  useSpring = true,
}: AnimatedNumericTextProps) {
  const animatedValue = useSharedValue(value);
  const previousValue = useSharedValue(value);
  const direction = useSharedValue(0); // Track direction: 1 for up, -1 for down

  useEffect(() => {
    const prevValue = previousValue.value;

    // Determine direction of change
    if (value > prevValue) {
      direction.value = 1; // incrementing - slide up
    } else if (value < prevValue) {
      direction.value = -1; // decrementing - slide down
    } else {
      direction.value = 0; // no change
    }

    previousValue.value = value;

    if (useSpring) {
      animatedValue.value = withSpring(value, {
        damping: 20,
        stiffness: 200,
        mass: 1,
      });
    } else {
      animatedValue.value = withTiming(value, { duration });
    }
  }, [value, animatedValue, previousValue, direction, useSpring, duration]);

  const animatedStyle = useAnimatedStyle(() => {
    const currentValue = Math.round(animatedValue.value);
    const progress = Math.abs(animatedValue.value - currentValue);

    // Create directional slide animation
    // Negative translateY moves up (for incrementing)
    // Positive translateY moves down (for decrementing)
    const translateY = interpolate(
      progress,
      [0, 0.5, 1],
      [0, direction.value * -3, 0] // Inverted because negative Y moves up
    );

    // Scale effect for emphasis
    const scale = interpolate(progress, [0, 0.3, 1], [1, 1.1, 1]);

    return {
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <Animated.Text style={[style, animatedStyle]}>
      {Math.round(animatedValue.value)}
    </Animated.Text>
  );
}
