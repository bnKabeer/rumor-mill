// Redis data structure schemas and validation utilities
export interface RedisGameData {
  state: string; // JSON serialized GameState
  players: string; // JSON array of player IDs
  evidence: string; // JSON array of evidence IDs
  votes: string; // JSON object of vote tallies
  results: string; // JSON serialized results
  created_at: string;
  updated_at: string;
}

export interface RedisPlayerData {
  game_id: string;
  username: string;
  role: string;
  joined_at: string;
  evidence_submitted: string; // boolean as string
  votes_cast: string; // number as string
  performance: string; // JSON serialized performance
  notifications: string; // JSON serialized preferences
}

export interface RedisEvidenceData {
  game_id: string;
  player_id: string;
  type: string;
  content: string;
  metadata: string; // JSON serialized
  submitted_at: string;
  votes_up: string; // number as string
  votes_down: string; // number as string
  flagged: string; // boolean as string
}

export interface RedisVoteData {
  vote_id: string;
  game_id: string;
  player_id: string;
  evidence_id: string;
  vote: string; // 'up' | 'down'
  timestamp: string;
}

export interface RedisSpyNominationData {
  nomination_id: string;
  game_id: string;
  spy_id: string;
  suspicious_player_ids: string; // JSON array
  timestamp: string;
}

// Redis key generators
export class RedisKeys {
  static game(gameId: string): string {
    return `game:${gameId}`;
  }

  static player(gameId: string, playerId: string): string {
    return `player:${gameId}:${playerId}`;
  }

  static evidence(evidenceId: string): string {
    return `evidence:${evidenceId}`;
  }

  static vote(voteId: string): string {
    return `vote:${voteId}`;
  }

  static spyNomination(nominationId: string): string {
    return `spy_nomination:${nominationId}`;
  }

  static gameEvidence(gameId: string): string {
    return `game_evidence:${gameId}`;
  }

  static gameVotes(gameId: string): string {
    return `game_votes:${gameId}`;
  }

  static playerEvidence(gameId: string, playerId: string): string {
    return `player_evidence:${gameId}:${playerId}`;
  }

  static evidenceVotes(evidenceId: string): string {
    return `evidence_votes:${evidenceId}`;
  }

  // Temporary keys for phase transitions
  static phaseTransition(gameId: string): string {
    return `phase_transition:${gameId}`;
  }

  // Leaderboard and statistics keys
  static gameLeaderboard(gameId: string): string {
    return `leaderboard:${gameId}`;
  }

  static globalStats(): string {
    return 'global_stats';
  }
}

// Validation utilities for Redis data
export class RedisValidator {
  static validateGameData(data: unknown): data is RedisGameData {
    return (
      typeof data === 'object' &&
      data !== null &&
      'state' in data &&
      'players' in data &&
      'evidence' in data &&
      'votes' in data &&
      'created_at' in data &&
      typeof (data as RedisGameData).state === 'string' &&
      typeof (data as RedisGameData).players === 'string' &&
      typeof (data as RedisGameData).evidence === 'string' &&
      typeof (data as RedisGameData).votes === 'string' &&
      typeof (data as RedisGameData).created_at === 'string'
    );
  }

  static validatePlayerData(data: unknown): data is RedisPlayerData {
    return (
      typeof data === 'object' &&
      data !== null &&
      'game_id' in data &&
      'username' in data &&
      'role' in data &&
      'joined_at' in data &&
      typeof (data as RedisPlayerData).game_id === 'string' &&
      typeof (data as RedisPlayerData).username === 'string' &&
      typeof (data as RedisPlayerData).role === 'string' &&
      typeof (data as RedisPlayerData).joined_at === 'string'
    );
  }

  static validateEvidenceData(data: unknown): data is RedisEvidenceData {
    return (
      typeof data === 'object' &&
      data !== null &&
      'game_id' in data &&
      'player_id' in data &&
      'type' in data &&
      'content' in data &&
      'submitted_at' in data &&
      typeof (data as RedisEvidenceData).game_id === 'string' &&
      typeof (data as RedisEvidenceData).player_id === 'string' &&
      typeof (data as RedisEvidenceData).type === 'string' &&
      typeof (data as RedisEvidenceData).content === 'string' &&
      typeof (data as RedisEvidenceData).submitted_at === 'string'
    );
  }
}

// Data transformation utilities
export class RedisTransformer {
  static serializeDate(date: Date): string {
    return date.toISOString();
  }

  static deserializeDate(dateString: string): Date {
    return new Date(dateString);
  }

  static serializeBoolean(value: boolean): string {
    return value.toString();
  }

  static deserializeBoolean(value: string): boolean {
    return value === 'true';
  }

  static serializeNumber(value: number): string {
    return value.toString();
  }

  static deserializeNumber(value: string): number {
    return parseInt(value, 10);
  }

  static serializeJSON<T>(value: T): string {
    return JSON.stringify(value);
  }

  static deserializeJSON<T>(value: string): T {
    return JSON.parse(value);
  }
}
