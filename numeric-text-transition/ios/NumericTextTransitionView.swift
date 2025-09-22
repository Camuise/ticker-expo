import SwiftUI
import UIKit
import ExpoModulesCore

// SwiftUI View that displays the numeric text with transition
struct NumericTextView: View {
    let value: Double
    let textColor: Color
    let fontSize: CGFloat
    let fontWeight: Font.Weight
    
    var body: some View {
        Text("\(Int(value))")
            .foregroundColor(textColor)
            .font(.system(size: fontSize, weight: fontWeight))
            .contentTransition(.numericText())
            .animation(.easeInOut(duration: 0.3), value: value)
    }
}

// UIViewRepresentable bridge to use SwiftUI in UIKit
struct NumericTextTransitionView: UIViewRepresentable {
    @Binding var value: Double
    @Binding var textColor: String
    @Binding var fontSize: Double
    @Binding var fontWeight: String
    
    func makeUIView(context: Context) -> UIView {
        let hostingController = UIHostingController(rootView: createSwiftUIView())
        hostingController.view.backgroundColor = UIColor.clear
        return hostingController.view
    }
    
    func updateUIView(_ uiView: UIView, context: Context) {
        if let hostingController = uiView.next as? UIHostingController<NumericTextView> {
            hostingController.rootView = createSwiftUIView()
        }
    }
    
    private func createSwiftUIView() -> NumericTextView {
        return NumericTextView(
            value: value,
            textColor: Color(uiColor: UIColor.fromHex(textColor)),
            fontSize: CGFloat(fontSize),
            fontWeight: mapFontWeight(fontWeight)
        )
    }
    
    private func mapFontWeight(_ weight: String) -> Font.Weight {
        switch weight.lowercased() {
        case "black":
            return .black
        case "heavy":
            return .heavy
        case "bold":
            return .bold
        case "semibold":
            return .semibold
        case "medium":
            return .medium
        case "regular", "normal":
            return .regular
        case "light":
            return .light
        case "thin":
            return .thin
        case "ultralight":
            return .ultraLight
        default:
            return .regular
        }
    }
}

// Extension to convert hex string to UIColor
extension UIColor {
    static func fromHex(_ hex: String) -> UIColor {
        var hexSanitized = hex.trimmingCharacters(in: .whitespacesAndNewlines)
        hexSanitized = hexSanitized.replacingOccurrences(of: "#", with: "")
        
        var rgb: UInt64 = 0
        
        var r: CGFloat = 0.0
        var g: CGFloat = 0.0
        var b: CGFloat = 0.0
        var a: CGFloat = 1.0
        
        let length = hexSanitized.count
        
        guard Scanner(string: hexSanitized).scanHexInt64(&rgb) else {
            return UIColor.black
        }
        
        if length == 6 {
            r = CGFloat((rgb & 0xFF0000) >> 16) / 255.0
            g = CGFloat((rgb & 0x00FF00) >> 8) / 255.0
            b = CGFloat(rgb & 0x0000FF) / 255.0
        } else if length == 8 {
            r = CGFloat((rgb & 0xFF000000) >> 24) / 255.0
            g = CGFloat((rgb & 0x00FF0000) >> 16) / 255.0
            b = CGFloat((rgb & 0x0000FF00) >> 8) / 255.0
            a = CGFloat(rgb & 0x000000FF) / 255.0
        } else {
            return UIColor.black
        }
        
        return UIColor(red: r, green: g, blue: b, alpha: a)
    }
}