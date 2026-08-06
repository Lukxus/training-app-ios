import SwiftUI

struct PrimaryActionTile: View {
    let title: String
    let subtitle: String
    let symbol: String
    let emphasized: Bool
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 20) {
                Image(systemName: symbol)
                    .font(.system(size: 28, weight: .medium))

                VStack(alignment: .leading, spacing: 4) {
                    Text(title)
                        .font(.headline.weight(.semibold))
                    Text(subtitle)
                        .font(.caption)
                        .foregroundStyle(emphasized ? Color.black.opacity(0.62) : AppTheme.secondaryText)
                        .lineLimit(2)
                }
            }
            .frame(maxWidth: .infinity, minHeight: 118, alignment: .leading)
            .padding(16)
            .foregroundStyle(emphasized ? Color.black : AppTheme.primaryText)
            .background(emphasized ? AppTheme.orange : AppTheme.raisedSurface)
            .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
            .overlay {
                if !emphasized {
                    RoundedRectangle(cornerRadius: 22, style: .continuous)
                        .stroke(AppTheme.divider, lineWidth: 1)
                }
            }
        }
        .buttonStyle(.plain)
        .accessibilityHint("Abre a sessão de \(title.lowercased())")
    }
}

