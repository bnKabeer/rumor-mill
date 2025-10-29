// Core game state and phase management types
export enum GamePhase {
  LOBBY = 'lobby',
  ROLE_ASSIGNMENT = 'role_assignment',
  EVIDENCE_SUBMISSION = 'evidence_submission',
  VOTING = 'voting',
  RESULTS = 'results',
  COMPLETED = 'completed',
}

export interface GameState {
  gameId: string;
  hostUserId: string;
  subredditName: string;
  rumorSeed: string;
  phase: GamePhase;
  createdAt: Date;
  startedAt?: Date;
  playerIds: string[];
  maxPlayers: number;
  phaseDeadlines: PhaseDeadlines;
  settings: GameSettings;
}

export interface PhaseDeadlines {
  evidenceSubmission?: Date;
  voting?: Date;
  results?: Date;
}

export interface GameSettings {
  evidenceSubmissionHours: number;
  votingHours: number;
  minPlayers: number;
  maxPlayers: number;
  roleDistribution: RoleDistribution;
}

export interface RoleDistribution {
  truthTellerPercent: number;
  deceiverPercent: number;
  spyPercent: number;
}

// Default game settings
export const DEFAULT_GAME_SETTINGS: GameSettings = {
  evidenceSubmissionHours: 24,
  votingHours: 24,
  minPlayers: 10,
  maxPlayers: 500,
  roleDistribution: {
    truthTellerPercent: 70,
    deceiverPercent: 20,
    spyPercent: 10,
  },
};
