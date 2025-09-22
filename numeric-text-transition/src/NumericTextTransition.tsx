import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

// Dynamic import for native module
const NativeNumericTextTransition = Platform.OS === "ios" ? (() => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const module = require("./NumericTextTransitionModule.native").default;
    return module.NumericTextTransitionView;
  } catch {
    return null;
  }
})() : null;

export interface NumericTextTransitionProps {
  value: number;
  textColor?: string;
  fontSize?: number;
  fontWeight?: "regular" | "medium" | "semibold" | "bold" | "heavy" | "black";
  style?: any;
}

// Simplified fallback component for non-iOS platforms
const AnimatedNumericText: React.FC<NumericTextTransitionProps> = ({
  value,
  textColor = "#000000",
  fontSize = 24,
  fontWeight = "regular",
  style,
}) => {
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  React.useEffect(() => {
    // Simple fade and scale animation on value change
    opacity.value = withTiming(0.7, { duration: 150, easing: Easing.out(Easing.quad) }, () => {
      opacity.value = withTiming(1, { duration: 150, easing: Easing.in(Easing.quad) });
    });
    
    scale.value = withTiming(1.1, { duration: 150, easing: Easing.out(Easing.quad) }, () => {
      scale.value = withTiming(1, { duration: 150, easing: Easing.in(Easing.quad) });
    });
  }, [value, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={[styles.container, style]}>
      <Animated.Text
        style={[
          styles.text,
          { color: textColor, fontSize, fontWeight: fontWeight as any },
          animatedStyle,
        ]}
      >
        {value}
      </Animated.Text>
    </View>
  );
};

// Native iOS component wrapper
const NativeIOSComponent: React.FC<NumericTextTransitionProps> = (props) => {
  if (!NativeNumericTextTransition) {
    return <AnimatedNumericText {...props} />;
  }

  return (
    <View style={[styles.container, props.style]}>
      <NativeNumericTextTransition
        value={props.value}
        textColor={props.textColor || "#000000"}
        fontSize={props.fontSize || 24}
        fontWeight={props.fontWeight || "regular"}
        style={{ flex: 1 }}
      />
    </View>
  );
};

// Main component that conditionally renders native or fallback
const NumericTextTransition: React.FC<NumericTextTransitionProps> = (props) => {
  // Use native iOS implementation when available
  if (Platform.OS === "ios" && NativeNumericTextTransition) {
    return <NativeIOSComponent {...props} />;
  }

  // Use animated implementation for other platforms or fallback
  return <AnimatedNumericText {...props} />;
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontVariant: ["tabular-nums"],
    textAlign: "center",
  },
});

export default NumericTextTransition;
