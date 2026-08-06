import Foundation
import UserNotifications

@MainActor
final class NotificationService: ObservableObject {
    enum AccessState: Equatable {
        case unknown
        case requesting
        case authorized
        case denied
        case failed(String)
    }

    @Published private(set) var state: AccessState = .unknown

    private let center = UNUserNotificationCenter.current()
    private let requestPrefix = "running-interval-"

    var statusText: String {
        switch state {
        case .unknown: "Não configurado"
        case .requesting: "Solicitando…"
        case .authorized: "Ativos"
        case .denied: "Desativados"
        case .failed: "Erro ao configurar"
        }
    }

    func refreshAuthorizationState() async {
        let settings = await center.notificationSettings()
        switch settings.authorizationStatus {
        case .authorized, .provisional, .ephemeral:
            state = .authorized
        case .denied:
            state = .denied
        case .notDetermined:
            state = .unknown
        @unknown default:
            state = .unknown
        }
    }

    @discardableResult
    func requestAccess() async -> Bool {
        state = .requesting
        do {
            let allowed = try await center.requestAuthorization(options: [.alert, .sound])
            state = allowed ? .authorized : .denied
            return allowed
        } catch {
            state = .failed(error.localizedDescription)
            return false
        }
    }

    func schedule(plan: IntervalWorkoutPlan, startingAt startDate: Date) async throws {
        let settings = await center.notificationSettings()
        let authorized = settings.authorizationStatus == .authorized
            || settings.authorizationStatus == .provisional
            || settings.authorizationStatus == .ephemeral

        var hasPermission = authorized
        if !hasPermission {
            hasPermission = await requestAccess()
        }

        guard hasPermission else {
            throw NotificationError.permissionDenied
        }

        cancelRunningAlerts()

        var elapsed: TimeInterval = 0

        for (index, stage) in plan.stages.enumerated() {
            if index > 0 {
                let fireDate = startDate.addingTimeInterval(elapsed)
                let interval = max(1, fireDate.timeIntervalSinceNow)
                let content = UNMutableNotificationContent()
                content.title = stage.displayTitle.uppercased()
                content.body = stage.kind.notificationBody
                content.sound = .default
                let trigger = UNTimeIntervalNotificationTrigger(
                    timeInterval: interval,
                    repeats: false
                )
                let request = UNNotificationRequest(
                    identifier: "\(requestPrefix)\(index)",
                    content: content,
                    trigger: trigger
                )
                try await center.add(request)
            }

            elapsed += stage.duration
        }
    }

    func cancelRunningAlerts() {
        let identifiers = (0..<64).map { "\(requestPrefix)\($0)" }
        center.removePendingNotificationRequests(withIdentifiers: identifiers)
    }
}

extension NotificationService {
    enum NotificationError: LocalizedError {
        case permissionDenied

        var errorDescription: String? {
            "Permita notificações para receber os alertas da corrida no relógio."
        }
    }
}
