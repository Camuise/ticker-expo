import React, { useEffect, useRef } from "react";
import { TextStyle, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface FixedPreciseNumericTextProps {
  value: number;
  style?: TextStyle;
  fontSize?: number;
}

// Fixed version that properly handles number length changes
export default function FixedPreciseNumericText({
  value,
  style,
  fontSize = 36,
}: FixedPreciseNumericTextProps) {
  const previousValue = useRef(value);
  const currentString = value.toString();
  const previousString = previousValue.current.toString();

  // Always work from right to left (ones, tens, hundreds, etc.)
  const maxDigits = Math.max(currentString.length, previousString.length);

  // Create an array representing each digit position (from right to left)
  const digits = [];
  for (let position = 0; position < maxDigits; position++) {
    const currentIndex = currentString.length - 1 - position;
    const previousIndex = previousString.length - 1 - position;

    const currentDigit = currentIndex >= 0 ? currentString[currentIndex] : "0";
    const previousDigit =
      previousIndex >= 0 ? previousString[previousIndex] : "0";

    // Only include this digit if it should be visible in the current number
    if (position < currentString.length) {
      digits.unshift({
        position,
        digit: parseInt(currentDigit),
        previousDigit: parseInt(previousDigit),
        hasChanged: currentDigit !== previousDigit,
        direction:
          parseInt(currentDigit) > parseInt(previousDigit)
            ? 1
            : parseInt(currentDigit) < parseInt(previousDigit)
            ? -1
            : 0,
      });
    }
  }

  // Update the ref after processing
  useEffect(() => {
    previousValue.current = value;
  }, [value]);

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {digits.map((digitInfo, displayIndex) => (
        <FixedAnimatedDigit
          key={`pos-${digitInfo.position}`} // Use position-based key
          digit={digitInfo.digit}
          hasChanged={digitInfo.hasChanged}
          direction={digitInfo.direction}
          style={style}
          fontSize={fontSize}
        />
      ))}
    </View>
  );
}

interface FixedAnimatedDigitProps {
  digit: number;
  hasChanged: boolean;
  direction: number;
  style?: TextStyle;
  fontSize: number;
}

function FixedAnimatedDigit({
  digit,
  hasChanged,
  direction,
  style,
  fontSize,
}: FixedAnimatedDigitProps) {
  const animationProgress = useSharedValue(0);
  const currentDigit = useSharedValue(digit);

  useEffect(() => {
    currentDigit.value = digit;

    if (hasChanged) {
      // Reset and start animation only if this digit changed
      animationProgress.value = 0;
      animationProgress.value = withSpring(1, {
        damping: 25,
        stiffness: 300,
        mass: 1,
      });
    } else {
      // Ensure no animation for unchanged digits
      animationProgress.value = 0;
    }
  }, [digit, hasChanged, animationProgress, currentDigit]);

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

// Alternative implementation with better state management
export function StableDigitNumericText({
  value,
  style,
  fontSize = 36,
}: FixedPreciseNumericTextProps) {
  const previousValue = useRef(value);
  const digitStates = useRef<
    Map<number, { digit: number; animationId: number }>
  >(new Map());
  const animationCounter = useRef(0);

  const currentString = value.toString();
  const previousString = previousValue.current.toString();

  // Track changes by digit position (from right: 0=ones, 1=tens, 2=hundreds, etc.)
  const digitChanges = new Map<
    number,
    {
      current: number;
      previous: number;
      hasChanged: boolean;
      direction: number;
      animationId: number;
    }
  >();

  // Analyze changes from right to left
  const maxLength = Math.max(currentString.length, previousString.length);
  for (let pos = 0; pos < maxLength; pos++) {
    const currentIndex = currentString.length - 1 - pos;
    const previousIndex = previousString.length - 1 - pos;

    const currentDigit =
      currentIndex >= 0 ? parseInt(currentString[currentIndex]) : 0;
    const previousDigit =
      previousIndex >= 0 ? parseInt(previousString[previousIndex]) : 0;

    const hasChanged = currentDigit !== previousDigit;
    const direction =
      currentDigit > previousDigit ? 1 : currentDigit < previousDigit ? -1 : 0;

    // Only include digits that should be visible
    if (currentIndex >= 0) {
      let animationId = digitStates.current.get(pos)?.animationId || 0;
      if (hasChanged) {
        animationId = ++animationCounter.current;
      }

      digitChanges.set(pos, {
        current: currentDigit,
        previous: previousDigit,
        hasChanged,
        direction,
        animationId,
      });

      digitStates.current.set(pos, { digit: currentDigit, animationId });
    }
  }

  // Update ref
  useEffect(() => {
    previousValue.current = value;
  }, [value]);

  // Create digits array in display order (left to right)
  const displayDigits = [];
  for (let pos = currentString.length - 1; pos >= 0; pos--) {
    const change = digitChanges.get(pos);
    if (change) {
      displayDigits.push({
        position: pos,
        ...change,
      });
    }
  }

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      {displayDigits.map((digitInfo) => (
        <StableAnimatedDigit
          key={`stable-${digitInfo.position}`}
          digit={digitInfo.current}
          hasChanged={digitInfo.hasChanged}
          direction={digitInfo.direction}
          animationId={digitInfo.animationId}
          style={style}
          fontSize={fontSize}
        />
      ))}
    </View>
  );
}

interface StableAnimatedDigitProps {
  digit: number;
  hasChanged: boolean;
  direction: number;
  animationId: number;
  style?: TextStyle;
  fontSize: number;
}

function StableAnimatedDigit({
  digit,
  hasChanged,
  direction,
  animationId,
  style,
  fontSize,
}: StableAnimatedDigitProps) {
  const animationProgress = useSharedValue(0);
  const lastAnimationId = useRef(animationId);

  useEffect(() => {
    // Only animate if this is a new animation (different animationId)
    if (hasChanged && animationId !== lastAnimationId.current) {
      lastAnimationId.current = animationId;
      animationProgress.value = 0;
      animationProgress.value = withSpring(1, {
        damping: 25,
        stiffness: 300,
        mass: 1,
      });
    }
  }, [hasChanged, animationId, animationProgress]);

  const animatedStyle = useAnimatedStyle(() => {
    if (!hasChanged) {
      return {
        transform: [{ translateY: 0 }, { scale: 1 }],
      };
    }

    const translateY = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [0, direction * fontSize * -0.15, 0]
    );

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
      {digit}
    </Animated.Text>
  );
}
