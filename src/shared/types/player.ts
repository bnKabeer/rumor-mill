// Player roles and state management types
export enum PlayerRole {
  TRUTH_TELLER = 'truth_teller',
  DECEIVER = 'deceiver',
  SPY = 'spy',
}

export interface PlayerState {
  playerId: string;
  gameId: string;
  username: string;
  role: PlayerRole;
  joinedAt: Date;
  evidenceSubmitted: boolean;
  votescast: number;
  performance: PlayerPerformance;
  notifications: NotificationPreferences;
}

export interface PlayerPerformance {
  score: number;
  accuracy: number;
  evidenceQuality?: number;
  spyEffectiveness?: number;
  deceptionSuccess?: number;
}

export interface NotificationPreferences {
  enabled: boolean;
  deadlineReminders: boolean;
  gameUpdates: boolean;
  achievements: boolean;
}

// Role-specific capabilities and restrictions
export interface RoleCapabilities {
  maxEvidenceSubmissions: number;
  canEditImages: boolean;
  canNominatePlayers: boolean;
  hasSpecialInterface: boolean;
}

export const ROLE_CAPABILITIES: Record<PlayerRole, RoleCapabilities> = {
  [PlayerRole.TRUTH_TELLER]: {
    maxEvidenceSubmissions: 3,
    canEditImages: false,
    canNominatePlayers: false,
    hasSpecialInterface: false,
  },
  [PlayerRole.DECEIVER]: {
    maxEvidenceSubmissions: 3,
    canEditImages: true,
    canNominatePlayers: false,
    hasSpecialInterface: true,
  },
  [PlayerRole.SPY]: {
    maxEvidenceSubmissions: 3,
    canEditImages: false,
    canNominatePlayers: true,
    hasSpecialInterface: true,
  },
};
