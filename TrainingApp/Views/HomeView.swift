import SwiftUI

struct HomeView: View {
    let openCalendar: () -> Void

    @State private var showRunSession = false
    @State private var showGymSession = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 22) {
                header
                actionGrid
                nextWorkout
            }
            .padding(.horizontal, 18)
            .padding(.top, 18)
            .padding(.bottom, 30)
        }
        .scrollIndicators(.hidden)
        .fullScreenCover(isPresented: $showRunSession) {
            RunSessionView(plan: .sample)
        }
        .fullScreenCover(isPresented: $showGymSession) {
            GymSessionView(exercises: .chestSample)
        }
    }

    private var header: some View {
        HStack(alignment: .center) {
            VStack(alignment: .leading, spacing: 4) {
                Text("SUA ROTINA")
                    .font(.caption.weight(.semibold))
                    .tracking(1.2)
                    .foregroundStyle(AppTheme.brightOrange)

                Text("Vamos treinar, Luiz")
                    .font(.largeTitle.bold())
                    .foregroundStyle(AppTheme.primaryText)
            }

            Spacer()

            Text("LS")
                .font(.subheadline.bold())
                .foregroundStyle(Color.black)
                .frame(width: 44, height: 44)
                .background(AppTheme.orange)
                .clipShape(Circle())
        }
    }

    private var actionGrid: some View {
        HStack(spacing: 10) {
            PrimaryActionTile(
                title: "Iniciar corrida",
                subtitle: "GPS, tiros e alertas",
                symbol: "timer",
                emphasized: true,
                action: { showRunSession = true }
            )

            PrimaryActionTile(
                title: "Iniciar academia",
                subtitle: "Séries, cargas e PRs",
                symbol: "dumbbell.fill",
                emphasized: false,
                action: { showGymSession = true }
            )
        }
    }

    private var nextWorkout: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("Próximo treino")
                    .font(.title3.bold())
                    .foregroundStyle(AppTheme.primaryText)
                Spacer()
                Button("Ver agenda", action: openCalendar)
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(AppTheme.brightOrange)
            }

            Button {
                showGymSession = true
            } label: {
                HStack(spacing: 12) {
                    Text("19:00")
                        .font(.subheadline.monospacedDigit().weight(.semibold))
                        .foregroundStyle(AppTheme.brightOrange)
                        .padding(.horizontal, 12)
                        .padding(.vertical, 11)
                        .background(AppTheme.raisedSurface)
                        .clipShape(RoundedRectangle(cornerRadius: 13, style: .continuous))

                    VStack(alignment: .leading, spacing: 3) {
                        Text("Fitboxing")
                            .font(.headline)
                        Text("Cardio · 50 min")
                            .font(.caption)
                            .foregroundStyle(AppTheme.secondaryText)
                    }

                    Spacer()
                    Image(systemName: "chevron.right")
                        .foregroundStyle(AppTheme.secondaryText)
                }
                .padding(14)
                .foregroundStyle(AppTheme.primaryText)
                .trainingSurface()
            }
            .buttonStyle(.plain)
        }
    }
}
