import SwiftUI

private struct CalendarDayOption: Identifiable {
    let weekday: Int
    let label: String
    let fullLabel: String
    let date: Int

    var id: Int { weekday }
}

struct TrainingCalendarView: View {
    private let week = ScheduledTraining.sampleWeek
    @State private var selectedWeekday = 4

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                header
                weekdayPicker
                selectedTrainingList
                weekPlan
            }
            .padding(.horizontal, 18)
            .padding(.top, 18)
            .padding(.bottom, 30)
        }
        .scrollIndicators(.hidden)
    }

    private var header: some View {
        HStack {
            VStack(alignment: .leading, spacing: 4) {
                Text("SEMANA PADRÃO")
                    .font(.caption.weight(.semibold))
                    .tracking(1.2)
                    .foregroundStyle(AppTheme.brightOrange)
                Text("Sua agenda")
                    .font(.largeTitle.bold())
                    .foregroundStyle(AppTheme.primaryText)
            }

            Spacer()

            Button(action: {}) {
                Image(systemName: "plus")
                    .font(.headline)
                    .foregroundStyle(Color.black)
                    .frame(width: 44, height: 44)
                    .background(AppTheme.orange)
                    .clipShape(Circle())
            }
            .accessibilityLabel("Adicionar treino")
        }
    }

    private var weekdayPicker: some View {
        HStack(spacing: 6) {
            ForEach(dayOptions) { day in
                Button {
                    selectedWeekday = day.weekday
                } label: {
                    VStack(spacing: 6) {
                        Text(day.label)
                            .font(.caption2.weight(.medium))
                        Text("\(day.date)")
                            .font(.subheadline.bold())
                    }
                    .frame(maxWidth: .infinity, minHeight: 58)
                    .foregroundStyle(selectedWeekday == day.weekday ? Color.black : AppTheme.secondaryText)
                    .background(selectedWeekday == day.weekday ? AppTheme.orange : Color.clear)
                    .clipShape(RoundedRectangle(cornerRadius: 15, style: .continuous))
                }
                .buttonStyle(.plain)
            }
        }
    }

    private var selectedTrainingList: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(selectedDayTitle)
                .font(.title3.bold())
                .foregroundStyle(AppTheme.primaryText)

            if selectedTrainings.isEmpty {
                HStack(spacing: 10) {
                    Image(systemName: "moon.stars.fill")
                        .foregroundStyle(AppTheme.brightOrange)
                    Text("Dia livre ou recuperação")
                        .foregroundStyle(AppTheme.secondaryText)
                    Spacer()
                }
                .padding(16)
                .trainingSurface()
            } else {
                ForEach(selectedTrainings) { training in
                    ScheduledTrainingRow(training: training)
                }
            }
        }
    }

    private var weekPlan: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("Visão da semana")
                .font(.title3.bold())
                .foregroundStyle(AppTheme.primaryText)

            ForEach(week) { training in
                HStack(alignment: .top, spacing: 12) {
                    Text(training.weekdayLabel)
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(AppTheme.brightOrange)
                        .frame(width: 30, alignment: .leading)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(training.title)
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(AppTheme.primaryText)
                        Text(training.companion.map { "Com \($0)" } ?? training.kind.title)
                            .font(.caption)
                            .foregroundStyle(AppTheme.secondaryText)
                    }
                    Spacer()
                    Text(training.time)
                        .font(.caption.monospacedDigit())
                        .foregroundStyle(AppTheme.secondaryText)
                }
                .padding(.vertical, 7)
            }
        }
        .padding(16)
        .trainingSurface()
    }

    private var selectedTrainings: [ScheduledTraining] {
        week.filter { $0.weekday == selectedWeekday }
    }

    private var selectedDayTitle: String {
        dayOptions.first(where: { $0.weekday == selectedWeekday })?.fullLabel ?? "Dia"
    }

    private var dayOptions: [CalendarDayOption] {
        [
            .init(weekday: 2, label: "Seg", fullLabel: "Segunda-feira", date: 3),
            .init(weekday: 3, label: "Ter", fullLabel: "Terça-feira", date: 4),
            .init(weekday: 4, label: "Qua", fullLabel: "Quarta-feira", date: 5),
            .init(weekday: 5, label: "Qui", fullLabel: "Quinta-feira", date: 6),
            .init(weekday: 6, label: "Sex", fullLabel: "Sexta-feira", date: 7),
            .init(weekday: 7, label: "Sáb", fullLabel: "Sábado", date: 8),
            .init(weekday: 1, label: "Dom", fullLabel: "Domingo", date: 9)
        ]
    }
}
