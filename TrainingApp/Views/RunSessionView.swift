import Combine
import SwiftUI

struct RunSessionView: View {
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var notifications: NotificationService

    @StateObject private var session: RunSessionController
    @State private var alertMessage: String?

    private let timer = Timer.publish(every: 1, on: .main, in: .common).autoconnect()

    init(plan: IntervalWorkoutPlan) {
        _session = StateObject(wrappedValue: RunSessionController(plan: plan))
    }

    var body: some View {
        ZStack {
            AppTheme.background.ignoresSafeArea()

            VStack(spacing: 22) {
                sessionHeader
                stageCard
                progressSection
                metrics
                Spacer()
                mainAction
            }
            .padding(18)
        }
        .onReceive(timer) { date in
            session.update(at: date)
        }
        .alert("Alertas da corrida", isPresented: alertBinding) {
            Button("OK", role: .cancel) { alertMessage = nil }
        } message: {
            Text(alertMessage ?? "")
        }
    }

    private var sessionHeader: some View {
        HStack {
            Button {
                notifications.cancelRunningAlerts()
                dismiss()
            } label: {
                Image(systemName: "chevron.left")
                    .frame(width: 42, height: 42)
                    .background(AppTheme.raisedSurface)
                    .clipShape(Circle())
            }
            .accessibilityLabel("Voltar")

            Spacer()

            VStack(spacing: 2) {
                Text("CORRIDA")
                    .font(.caption2.weight(.semibold))
                    .tracking(1)
                    .foregroundStyle(AppTheme.brightOrange)
                Text(session.plan.name)
                    .font(.headline)
                    .foregroundStyle(AppTheme.primaryText)
            }

            Spacer()

            Button(action: {}) {
                Image(systemName: "ellipsis")
                    .frame(width: 42, height: 42)
                    .background(AppTheme.raisedSurface)
                    .clipShape(Circle())
            }
            .accessibilityLabel("Mais opções")
        }
    }

    private var stageCard: some View {
        VStack(spacing: 8) {
            Text(session.status == .completed ? "TREINO CONCLUÍDO" : (session.currentStage?.displayTitle.uppercased() ?? "PREPARAR"))
                .font(.caption.weight(.bold))
                .tracking(1.1)

            Text(session.formattedRemaining)
                .font(.system(size: 62, weight: .bold, design: .rounded))
                .monospacedDigit()

            Text(stageDescription)
                .font(.subheadline)
                .foregroundStyle(Color.black.opacity(0.65))
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 28)
        .foregroundStyle(Color.black)
        .background(AppTheme.orange)
        .clipShape(RoundedRectangle(cornerRadius: 26, style: .continuous))
    }

    private var progressSection: some View {
        VStack(spacing: 8) {
            ProgressView(value: session.progress)
                .tint(AppTheme.orange)
                .background(AppTheme.divider)
                .clipShape(Capsule())
            HStack {
                Text("Etapa \(min(session.currentStageIndex + 1, session.plan.stages.count)) de \(session.plan.stages.count)")
                Spacer()
                Text("\(Int(session.progress * 100))%")
            }
            .font(.caption.monospacedDigit())
            .foregroundStyle(AppTheme.secondaryText)
        }
    }

    private var metrics: some View {
        HStack(spacing: 8) {
            metric(value: formattedElapsed, label: "Tempo")
            metric(value: "—", label: "Distância")
            metric(value: "—", label: "Ritmo")
        }
    }

    private func metric(value: String, label: String) -> some View {
        VStack(spacing: 5) {
            Text(value)
                .font(.headline.monospacedDigit())
                .foregroundStyle(AppTheme.primaryText)
            Text(label.uppercased())
                .font(.caption2.weight(.medium))
                .foregroundStyle(AppTheme.secondaryText)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 15)
        .trainingSurface()
    }

    private var mainAction: some View {
        Button {
            switch session.status {
            case .ready:
                let startDate = Date()
                session.start(at: startDate)
                Task {
                    do {
                        try await notifications.schedule(plan: session.plan, startingAt: startDate)
                    } catch {
                        alertMessage = error.localizedDescription
                    }
                }
            case .running:
                notifications.cancelRunningAlerts()
                session.reset()
            case .completed:
                notifications.cancelRunningAlerts()
                dismiss()
            }
        } label: {
            Label(mainActionTitle, systemImage: mainActionSymbol)
                .font(.headline)
                .frame(maxWidth: .infinity, minHeight: 58)
                .foregroundStyle(Color.black)
                .background(AppTheme.orange)
                .clipShape(RoundedRectangle(cornerRadius: 19, style: .continuous))
        }
        .buttonStyle(.plain)
    }

    private var mainActionTitle: String {
        switch session.status {
        case .ready: "Iniciar e ativar alertas"
        case .running: "Encerrar treino"
        case .completed: "Concluir"
        }
    }

    private var mainActionSymbol: String {
        switch session.status {
        case .ready: "play.fill"
        case .running: "stop.fill"
        case .completed: "checkmark"
        }
    }

    private var stageDescription: String {
        guard session.status != .completed else { return "Bom trabalho!" }
        return session.currentStage?.kind.notificationBody ?? "Prepare-se para começar."
    }

    private var formattedElapsed: String {
        let value = Int(session.elapsed)
        return String(format: "%02d:%02d", value / 60, value % 60)
    }

    private var alertBinding: Binding<Bool> {
        Binding(
            get: { alertMessage != nil },
            set: { if !$0 { alertMessage = nil } }
        )
    }
}

