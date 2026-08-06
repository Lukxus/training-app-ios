import SwiftUI

struct HistoryView: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                Text("EVOLUÇÃO")
                    .font(.caption.weight(.semibold))
                    .tracking(1.2)
                    .foregroundStyle(AppTheme.brightOrange)
                Text("Histórico")
                    .font(.largeTitle.bold())
                    .foregroundStyle(AppTheme.primaryText)

                VStack(spacing: 14) {
                    Image(systemName: "chart.line.uptrend.xyaxis")
                        .font(.system(size: 34))
                        .foregroundStyle(AppTheme.orange)
                    Text("Treinos e recordes")
                        .font(.title3.bold())
                    Text("Aqui aparecerão sua consistência, volume, corridas e PRs.")
                        .multilineTextAlignment(.center)
                        .foregroundStyle(AppTheme.secondaryText)
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 48)
                .trainingSurface()
            }
            .padding(18)
        }
    }
}

