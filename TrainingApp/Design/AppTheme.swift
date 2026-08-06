import SwiftUI

enum AppTheme {
    static let background = Color(red: 0.027, green: 0.027, blue: 0.027)
    static let surface = Color(red: 0.075, green: 0.075, blue: 0.075)
    static let raisedSurface = Color(red: 0.11, green: 0.11, blue: 0.11)
    static let orange = Color(red: 1.0, green: 0.416, blue: 0.0)
    static let brightOrange = Color(red: 1.0, green: 0.56, blue: 0.15)
    static let primaryText = Color(red: 1.0, green: 0.97, blue: 0.94)
    static let secondaryText = Color(red: 0.62, green: 0.62, blue: 0.62)
    static let divider = Color(red: 0.17, green: 0.17, blue: 0.17)
}

struct SurfaceModifier: ViewModifier {
    func body(content: Content) -> some View {
        content
            .background(AppTheme.surface)
            .clipShape(RoundedRectangle(cornerRadius: 20, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: 20, style: .continuous)
                    .stroke(AppTheme.divider, lineWidth: 1)
            }
    }
}

extension View {
    func trainingSurface() -> some View {
        modifier(SurfaceModifier())
    }
}

