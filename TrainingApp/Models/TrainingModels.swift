import Foundation

enum TrainingKind: String, CaseIterable, Codable, Identifiable {
    case strength
    case running
    case fitboxing
    case mobility

    var id: String { rawValue }

    var title: String {
        switch self {
        case .strength: "Academia"
        case .running: "Corrida"
        case .fitboxing: "Fitboxing"
        case .mobility: "Mobilidade"
        }
    }

    var symbol: String {
        switch self {
        case .strength: "dumbbell.fill"
        case .running: "figure.run"
        case .fitboxing: "figure.boxing"
        case .mobility: "figure.cooldown"
        }
    }
}

struct ScheduledTraining: Identifiable, Hashable {
    let id: UUID
    let weekday: Int
    let weekdayLabel: String
    let title: String
    let kind: TrainingKind
    let time: String
    let companion: String?

    init(
        id: UUID = UUID(),
        weekday: Int,
        weekdayLabel: String,
        title: String,
        kind: TrainingKind,
        time: String,
        companion: String? = nil
    ) {
        self.id = id
        self.weekday = weekday
        self.weekdayLabel = weekdayLabel
        self.title = title
        self.kind = kind
        self.time = time
        self.companion = companion
    }
}

extension ScheduledTraining {
    static let sampleWeek: [ScheduledTraining] = [
        .init(weekday: 2, weekdayLabel: "Seg", title: "Treino de peito", kind: .strength, time: "18:30"),
        .init(weekday: 3, weekdayLabel: "Ter", title: "Corrida no parque", kind: .running, time: "07:00", companion: "Tessie"),
        .init(weekday: 4, weekdayLabel: "Qua", title: "Fitboxing", kind: .fitboxing, time: "19:00"),
        .init(weekday: 5, weekdayLabel: "Qui", title: "Treino de perna", kind: .strength, time: "18:30"),
        .init(weekday: 6, weekdayLabel: "Sex", title: "Treino de costas", kind: .strength, time: "18:30"),
        .init(weekday: 7, weekdayLabel: "Sáb", title: "Corrida", kind: .running, time: "08:00", companion: "Chiara")
    ]
}

enum RunningStageKind: String, Codable {
    case warmup
    case effort
    case recovery
    case cooldown

    var title: String {
        switch self {
        case .warmup: "Aquecimento"
        case .effort: "Tiro"
        case .recovery: "Recuperação"
        case .cooldown: "Desaquecimento"
        }
    }

    var notificationBody: String {
        switch self {
        case .warmup: "Comece leve e prepare o corpo."
        case .effort: "TIRO AGORA — aumente o ritmo."
        case .recovery: "RECUPERAÇÃO — reduza o ritmo."
        case .cooldown: "Desacelere e finalize o treino."
        }
    }
}

struct RunningStage: Identifiable, Codable {
    let id: UUID
    let kind: RunningStageKind
    let duration: TimeInterval
    let repetition: Int?

    init(id: UUID = UUID(), kind: RunningStageKind, duration: TimeInterval, repetition: Int? = nil) {
        self.id = id
        self.kind = kind
        self.duration = duration
        self.repetition = repetition
    }

    var displayTitle: String {
        guard let repetition else { return kind.title }
        return "\(kind.title) \(repetition)"
    }
}

struct IntervalWorkoutPlan: Identifiable, Codable {
    let id: UUID
    let name: String
    let stages: [RunningStage]

    init(id: UUID = UUID(), name: String, stages: [RunningStage]) {
        self.id = id
        self.name = name
        self.stages = stages
    }

    var totalDuration: TimeInterval {
        stages.reduce(0) { $0 + $1.duration }
    }

    static let sample: IntervalWorkoutPlan = {
        var stages: [RunningStage] = [
            RunningStage(kind: .warmup, duration: 5 * 60)
        ]

        for repetition in 1...6 {
            stages.append(RunningStage(kind: .effort, duration: 60, repetition: repetition))
            stages.append(RunningStage(kind: .recovery, duration: 2 * 60, repetition: repetition))
        }

        stages.append(RunningStage(kind: .cooldown, duration: 5 * 60))
        return IntervalWorkoutPlan(name: "6 tiros de 1 minuto", stages: stages)
    }()
}

struct GymExercise: Identifiable, Hashable {
    let id: UUID
    let name: String
    let totalSets: Int
    let targetRepetitions: Int
    let previousBest: Double

    init(
        id: UUID = UUID(),
        name: String,
        totalSets: Int,
        targetRepetitions: Int,
        previousBest: Double
    ) {
        self.id = id
        self.name = name
        self.totalSets = totalSets
        self.targetRepetitions = targetRepetitions
        self.previousBest = previousBest
    }
}

extension GymExercise {
    static let chestSample: [GymExercise] = [
        .init(name: "Supino reto", totalSets: 4, targetRepetitions: 8, previousBest: 72),
        .init(name: "Supino inclinado", totalSets: 3, targetRepetitions: 10, previousBest: 30),
        .init(name: "Crucifixo", totalSets: 3, targetRepetitions: 12, previousBest: 18),
        .init(name: "Tríceps na polia", totalSets: 3, targetRepetitions: 12, previousBest: 35)
    ]
}
