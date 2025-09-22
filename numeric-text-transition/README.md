# Numeric Text Transition

A React Native component for animated numeric text transitions with native iOS SwiftUI `.contentTransition(.numericText())` support and a React Native Reanimated fallback for other platforms.

## Features

- **iOS**: Uses native SwiftUI `.contentTransition(.numericText())` for smooth, system-native animations
- **Android/Web**: Falls back to a custom React Native Reanimated implementation with digit-by-digit rolling animations
- **TypeScript**: Full TypeScript support with proper type definitions
- **Customizable**: Supports text color, font size, and font weight customization

## Installation

This is a local Expo module. Make sure you have the required dependencies:

```bash
npx expo install expo-modules-core react-native-reanimated
```

## Setup

1. Add the module to your project by copying the `numeric-text-transition` folder to your project root
2. Run prebuild to generate native code:

```bash
npx expo prebuild --clean
```

3. For iOS, make sure your project targets iOS 15.0 or later (required for `.contentTransition(.numericText())`)

## Usage

```typescript
import NumericTextTransition from './numeric-text-transition/src/NumericTextTransition';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <NumericTextTransition
        value={count}
        textColor="#007AFF"
        fontSize={48}
        fontWeight="bold"
      />
      <Button
        title="Increment"
        onPress={() => setCount(count + 1)}
      />
    </View>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | **required** | The numeric value to display |
| `textColor` | `string` | `"#000000"` | Text color in hex format (e.g., "#FF0000") |
| `fontSize` | `number` | `24` | Font size in points |
| `fontWeight` | `string` | `"regular"` | Font weight: "regular", "medium", "semibold", "bold", "heavy", "black" |
| `style` | `ViewStyle` | `undefined` | Additional styles to apply to the container |

## Platform Behavior

### iOS (Native SwiftUI)

- Uses the native `.contentTransition(.numericText())` modifier
- Provides smooth, system-native animations that match iOS design guidelines
- Requires iOS 15.0 or later

### Android/Web (React Native Reanimated Fallback)

- Uses a custom implementation with React Native Reanimated
- Animates each digit individually with a rolling effect
- Provides smooth transitions using timing animations with easing

## Development

To modify the module:

1. Make changes to the TypeScript/Swift files
2. Run `npx expo prebuild --clean` to regenerate native code
3. Test on both iOS and Android to ensure proper fallback behavior

## Requirements

- Expo SDK 49+
- iOS 15.0+ (for native SwiftUI transitions)
- expo-modules-core
- react-native-reanimated

## License

MIT
