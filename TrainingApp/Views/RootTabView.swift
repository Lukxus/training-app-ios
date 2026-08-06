import SwiftUI

struct RootTabView: View {
    enum Tab: String, CaseIterable, Identifiable {
        case home
        case calendar
        case history
        case profile

        var id: String { rawValue }

        var title: String {
            switch self {
            case .home: "Início"
            case .calendar: "Agenda"
            case .history: "Histórico"
            case .profile: "Perfil"
            }
        }

        var symbol: String {
            switch self {
            case .home: "house.fill"
            case .calendar: "calendar"
            case .history: "chart.bar.fill"
            case .profile: "person.fill"
            }
        }
    }

    @State private var selectedTab: Tab = .home

    var body: some View {
        ZStack {
            AppTheme.background.ignoresSafeArea()

            VStack(spacing: 0) {
                Group {
                    switch selectedTab {
                    case .home:
                        HomeView(openCalendar: { selectedTab = .calendar })
                    case .calendar:
                        TrainingCalendarView()
                    case .history:
                        HistoryView()
                    case .profile:
                        ProfileView()
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)

                bottomBar
            }
        }
        .tint(AppTheme.orange)
    }

    private var bottomBar: some View {
        HStack(spacing: 6) {
            ForEach(Tab.allCases) { tab in
                Button {
                    selectedTab = tab
                } label: {
                    VStack(spacing: 5) {
                        Image(systemName: tab.symbol)
                            .font(.system(size: 18, weight: .medium))
                        Text(tab.title)
                            .font(.caption2.weight(.medium))
                    }
                    .frame(maxWidth: .infinity, minHeight: 52)
                    .foregroundStyle(selectedTab == tab ? Color.black : AppTheme.secondaryText)
                    .background(selectedTab == tab ? AppTheme.orange : Color.clear)
                    .clipShape(RoundedRectangle(cornerRadius: 15, style: .continuous))
                }
                .buttonStyle(.plain)
                .accessibilityLabel(tab.title)
                .accessibilityAddTraits(selectedTab == tab ? .isSelected : [])
            }
        }
        .padding(.horizontal, 12)
        .padding(.top, 10)
        .padding(.bottom, 8)
        .background(AppTheme.surface)
        .overlay(alignment: .top) {
            Rectangle()
                .fill(AppTheme.divider)
                .frame(height: 1)
        }
    }
}

