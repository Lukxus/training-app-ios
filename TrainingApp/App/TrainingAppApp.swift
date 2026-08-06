import SwiftUI

@main
struct TrainingAppApp: App {
    @StateObject private var healthKit = HealthKitService()
    @StateObject private var notifications = NotificationService()

    var body: some Scene {
        WindowGroup {
            RootTabView()
                .environmentObject(healthKit)
                .environmentObject(notifications)
                .preferredColorScheme(.dark)
        }
    }
}

