import Combine
import SwiftUI

struct GymSessionView: View {
    @Environment(\.dismiss) private var dismiss

    let exercises: [GymExercise]

    @State private var exerciseIndex = 0
    @State private var currentSet = 1
    @State private var load = 70.0
    @State private var repetitions = 8
    @State private var restEndsAt: Date?
    @State private var restRemaining = 0
    @State private var showPersonalRecord = false

    private let timer = Timer.publish(every: 1, on: .main, in: .common).autoconnect()

    var body: some View {
        ZStack {
            AppTheme.background.ignoresSafeArea()

            VStack(spacing: 20) {
                header
                exerciseHeading
                setCard
                Spacer()
                completeButton
            }
            .padding(18)
        }
        .onReceive(timer) { date in
            guard let restEndsAt else { return }
            restRemaining = max(0, Int(restEndsAt.timeIntervalSince(date).rounded(.up)))
            if restRemaining == 0 {
                self.restEndsAt = nil
            }
        }
        .alert("Novo PR!", isPresented: $showPersonalRecord) {
            Button("Registrar") {}
        } message: {
            Text("\(Int(load)) kg no \(currentExercise.name).")
        }
    }

    private var currentExercise: GymExercise {
        exercises[min(exerciseIndex, max(0, exercises.count - 1))]
    }

    private var header: some View {
        HStack {
            Button(action: { dismiss() }) {
                Image(systemName: "chevron.left")
                    .frame(width: 42, height: 42)
                    .background(AppTheme.raisedSurface)
                    .clipShape(Circle())
            }
            .accessibilityLabel("Voltar")

            Spacer()
            Text("Treino de peito")
                .font(.headline)
                .foregroundStyle(AppTheme.primaryText)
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

    private var exerciseHeading: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("EXERCÍCIO \(exerciseIndex + 1) DE \(exercises.count)")
                .font(.caption.weight(.semibold))
                .tracking(1.1)
                .foregroundStyle(AppTheme.brightOrange)
            Text(currentExercise.name)
                .font(.largeTitle.bold())
                .foregroundStyle(AppTheme.primaryText)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private var setCard: some View {
        VStack(spacing: 20) {
            HStack {
                Text("Série \(currentSet) de \(currentExercise.totalSets)")
                Spacer()
                Text("Meta: \(currentExercise.targetRepetitions) reps")
            }
            .font(.caption)
            .foregroundStyle(AppTheme.secondaryText)

            stepper(
                title: "Carga",
                value: "\(Int(load)) kg",
                decrease: { load = max(0, load - 2) },
                increase: { load += 2 }
            )

            Divider().overlay(AppTheme.divider)

            stepper(
                title: "Repetições",
                value: "\(repetitions)",
                decrease: { repetitions = max(1, repetitions - 1) },
                increase: { repetitions += 1 }
            )
        }
        .padding(18)
        .trainingSurface()
    }

    private func stepper(title: String, value: String, decrease: @escaping () -> Void, increase: @escaping () -> Void) -> some View {
        VStack(spacing: 12) {
            Text(title.uppercased())
                .font(.caption2.weight(.medium))
                .foregroundStyle(AppTheme.secondaryText)

            HStack(spacing: 14) {
                stepperButton(symbol: "minus", action: decrease)
                Text(value)
                    .font(.system(size: 32, weight: .bold, design: .rounded))
                    .monospacedDigit()
                    .foregroundStyle(AppTheme.primaryText)
                    .frame(maxWidth: .infinity)
                stepperButton(symbol: "plus", action: increase)
            }
        }
    }

    private func stepperButton(symbol: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.headline)
                .frame(width: 50, height: 50)
                .foregroundStyle(AppTheme.primaryText)
                .background(AppTheme.raisedSurface)
                .clipShape(RoundedRectangle(cornerRadius: 16, style: .continuous))
        }
        .buttonStyle(.plain)
    }

    private var completeButton: some View {
        Button(action: completeSet) {
            Label(
                restEndsAt == nil ? "Concluir série" : "Descanso · \(formattedRest)",
                systemImage: restEndsAt == nil ? "checkmark" : "timer"
            )
            .font(.headline)
            .frame(maxWidth: .infinity, minHeight: 60)
            .foregroundStyle(Color.black)
            .background(AppTheme.orange)
            .clipShape(RoundedRectangle(cornerRadius: 19, style: .continuous))
        }
        .buttonStyle(.plain)
        .disabled(restEndsAt != nil)
    }

    private func completeSet() {
        if load > currentExercise.previousBest {
            showPersonalRecord = true
        }

        if currentSet < currentExercise.totalSets {
            currentSet += 1
            restEndsAt = Date().addingTimeInterval(90)
            restRemaining = 90
        } else if exerciseIndex < exercises.count - 1 {
            exerciseIndex += 1
            currentSet = 1
            repetitions = exercises[exerciseIndex].targetRepetitions
            load = min(load, exercises[exerciseIndex].previousBest)
            restEndsAt = Date().addingTimeInterval(90)
            restRemaining = 90
        } else {
            dismiss()
        }
    }

    private var formattedRest: String {
        String(format: "%02d:%02d", restRemaining / 60, restRemaining % 60)
    }
}

