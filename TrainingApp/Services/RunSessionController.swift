import Foundation

@MainActor
final class RunSessionController: ObservableObject {
    enum Status: Equatable {
        case ready
        case running
        case completed
    }

    @Published private(set) var status: Status = .ready
    @Published private(set) var currentStageIndex = 0
    @Published private(set) var remaining: TimeInterval
    @Published private(set) var elapsed: TimeInterval = 0

    let plan: IntervalWorkoutPlan
    private var startedAt: Date?

    init(plan: IntervalWorkoutPlan) {
        self.plan = plan
        remaining = plan.stages.first?.duration ?? 0
    }

    var currentStage: RunningStage? {
        guard plan.stages.indices.contains(currentStageIndex) else { return nil }
        return plan.stages[currentStageIndex]
    }

    var progress: Double {
        guard plan.totalDuration > 0 else { return 0 }
        return min(1, elapsed / plan.totalDuration)
    }

    var formattedRemaining: String {
        let total = max(0, Int(remaining.rounded(.up)))
        return String(format: "%02d:%02d", total / 60, total % 60)
    }

    func start(at date: Date = Date()) {
        startedAt = date
        status = .running
        currentStageIndex = 0
        remaining = plan.stages.first?.duration ?? 0
        elapsed = 0
    }

    func update(at date: Date = Date()) {
        guard status == .running, let startedAt else { return }

        elapsed = max(0, date.timeIntervalSince(startedAt))
        var cursor: TimeInterval = 0

        for (index, stage) in plan.stages.enumerated() {
            let stageEnd = cursor + stage.duration
            if elapsed < stageEnd {
                currentStageIndex = index
                remaining = stageEnd - elapsed
                return
            }
            cursor = stageEnd
        }

        status = .completed
        currentStageIndex = max(0, plan.stages.count - 1)
        remaining = 0
    }

    func reset() {
        startedAt = nil
        status = .ready
        currentStageIndex = 0
        remaining = plan.stages.first?.duration ?? 0
        elapsed = 0
    }
}
