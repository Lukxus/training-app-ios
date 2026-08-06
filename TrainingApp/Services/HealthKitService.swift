import Foundation
import HealthKit

@MainActor
final class HealthKitService: ObservableObject {
    enum AccessState: Equatable {
        case idle
        case unavailable
        case requesting
        case requestCompleted
        case failed(String)
    }

    @Published private(set) var state: AccessState = .idle

    private let store = HKHealthStore()

    var isAvailable: Bool {
        HKHealthStore.isHealthDataAvailable()
    }

    var statusText: String {
        switch state {
        case .idle: "Não configurado"
        case .unavailable: "Indisponível neste aparelho"
        case .requesting: "Solicitando…"
        case .requestCompleted: "Permissões solicitadas"
        case .failed: "Não foi possível conectar"
        }
    }

    func requestAccess() async {
        guard isAvailable else {
            state = .unavailable
            return
        }

        state = .requesting

        let readableQuantities: [HKQuantityTypeIdentifier] = [
            .heartRate,
            .activeEnergyBurned,
            .distanceWalkingRunning,
            .stepCount
        ]

        let readableTypes = readableQuantities.compactMap {
            HKQuantityType.quantityType(forIdentifier: $0)
        }

        var typesToRead = Set(readableTypes.map { $0 as HKObjectType })
        typesToRead.insert(.workoutType())

        let typesToShare: Set<HKSampleType> = [.workoutType()]

        do {
            try await store.requestAuthorization(toShare: typesToShare, read: typesToRead)
            state = .requestCompleted
        } catch {
            state = .failed(error.localizedDescription)
        }
    }
}
