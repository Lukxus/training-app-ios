import SwiftUI

struct ProfileView: View {
    @EnvironmentObject private var healthKit: HealthKitService
    @EnvironmentObject private var notifications: NotificationService

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                Text("CONFIGURAÇÕES")
                    .font(.caption.weight(.semibold))
                    .tracking(1.2)
                    .foregroundStyle(AppTheme.brightOrange)
                Text("Perfil e integrações")
                    .font(.largeTitle.bold())
                    .foregroundStyle(AppTheme.primaryText)

                integrationRow(
                    title: "Apple Saúde",
                    subtitle: healthKit.statusText,
                    symbol: "heart.fill"
                ) {
                    Task { await healthKit.requestAccess() }
                }

                integrationRow(
                    title: "Alertas no relógio",
                    subtitle: notifications.statusText,
                    symbol: "bell.fill"
                ) {
                    Task { await notifications.requestAccess() }
                }

                Text("O relógio Xiaomi recebe os alertas por meio do espelhamento das notificações do iPhone configurado no Mi Fitness.")
                    .font(.footnote)
                    .foregroundStyle(AppTheme.secondaryText)
                    .padding(.horizontal, 4)
            }
            .padding(18)
        }
        .task {
            await notifications.refreshAuthorizationState()
        }
    }

    private func integrationRow(
        title: String,
        subtitle: String,
        symbol: String,
        action: @escaping () -> Void
    ) -> some View {
        Button(action: action) {
            HStack(spacing: 14) {
                Image(systemName: symbol)
                    .font(.title3)
                    .foregroundStyle(Color.black)
                    .frame(width: 44, height: 44)
                    .background(AppTheme.orange)
                    .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))

                VStack(alignment: .leading, spacing: 3) {
                    Text(title)
                        .font(.headline)
                        .foregroundStyle(AppTheme.primaryText)
                    Text(subtitle)
                        .font(.caption)
                        .foregroundStyle(AppTheme.secondaryText)
                }

                Spacer()
                Image(systemName: "chevron.right")
                    .foregroundStyle(AppTheme.secondaryText)
            }
            .padding(15)
            .trainingSurface()
        }
        .buttonStyle(.plain)
    }
}
