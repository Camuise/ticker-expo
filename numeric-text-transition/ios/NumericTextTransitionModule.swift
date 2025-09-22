import ExpoModulesCore
import SwiftUI

public class NumericTextTransitionModule: Module {
    public func definition() -> ModuleDefinition {
        Name("NumericTextTransition")
        
        ViewManager {
            View {
                NumericTextTransitionViewManager()
            }
            
            Props {
                Prop("value") { (view: NumericTextTransitionViewManager, value: Double) in
                    view.value = value
                }
                
                Prop("textColor") { (view: NumericTextTransitionViewManager, color: String) in
                    view.textColor = color
                }
                
                Prop("fontSize") { (view: NumericTextTransitionViewManager, size: Double) in
                    view.fontSize = size
                }
                
                Prop("fontWeight") { (view: NumericTextTransitionViewManager, weight: String) in
                    view.fontWeight = weight
                }
            }
        }
    }
}

class NumericTextTransitionViewManager: UIView {
    private var hostingController: UIHostingController<NumericTextView>?
    
    var value: Double = 0 {
        didSet {
            updateView()
        }
    }
    
    var textColor: String = "#000000" {
        didSet {
            updateView()
        }
    }
    
    var fontSize: Double = 24 {
        didSet {
            updateView()
        }
    }
    
    var fontWeight: String = "regular" {
        didSet {
            updateView()
        }
    }
    
    override init(frame: CGRect) {
        super.init(frame: frame)
        setupView()
    }
    
    required init?(coder: NSCoder) {
        super.init(coder: coder)
        setupView()
    }
    
    private func setupView() {
        backgroundColor = UIColor.clear
        updateView()
    }
    
    private func updateView() {
        // Remove existing hosting controller
        hostingController?.view.removeFromSuperview()
        hostingController?.removeFromParent()
        
        // Create new SwiftUI view
        let swiftUIView = NumericTextView(
            value: value,
            textColor: Color(uiColor: UIColor.fromHex(textColor)),
            fontSize: CGFloat(fontSize),
            fontWeight: mapFontWeight(fontWeight)
        )
        
        // Create hosting controller
        hostingController = UIHostingController(rootView: swiftUIView)
        hostingController?.view.backgroundColor = UIColor.clear
        
        guard let hostingView = hostingController?.view else { return }
        
        // Add as subview
        addSubview(hostingView)
        hostingView.translatesAutoresizingMaskIntoConstraints = false
        NSLayoutConstraint.activate([
            hostingView.topAnchor.constraint(equalTo: topAnchor),
            hostingView.leadingAnchor.constraint(equalTo: leadingAnchor),
            hostingView.trailingAnchor.constraint(equalTo: trailingAnchor),
            hostingView.bottomAnchor.constraint(equalTo: bottomAnchor)
        ])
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

// Extension to convert hex string to UIColor (if not already defined)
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