import SwiftUI

struct ScheduledTrainingRow: View {
    let training: ScheduledTraining

    var body: some View {
        HStack(spacing: 12) {
            RoundedRectangle(cornerRadius: 3)
                .fill(AppTheme.orange)
                .frame(width: 4, height: 42)

            Image(systemName: training.kind.symbol)
                .font(.title3)
                .foregroundStyle(AppTheme.brightOrange)
                .frame(width: 30)

            VStack(alignment: .leading, spacing: 3) {
                Text(training.title)
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(AppTheme.primaryText)

                Text(detailText)
                    .font(.caption)
                    .foregroundStyle(AppTheme.secondaryText)
            }

            Spacer(minLength: 8)

            Text(training.time)
                .font(.caption.monospacedDigit())
                .foregroundStyle(AppTheme.secondaryText)
        }
        .padding(14)
        .trainingSurface()
    }

    private var detailText: String {
        if let companion = training.companion {
            return "\(training.kind.title) · com \(companion)"
        }
        return training.kind.title
    }
}

