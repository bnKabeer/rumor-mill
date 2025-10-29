import { GamePhase } from './game';
import { PlayerRole, PlayerPerformance } from './player';
import { EvidenceItem, PublicEvidenceItem, VoteTally } from './evidence';

// Legacy counter API types (keeping for compatibility)
export type InitResponse = {
  type: 'init';
  postId: string;
  count: number;
  username: string;
};

export type IncrementResponse = {
  type: 'increment';
  postId: string;
  count: number;
};

export type DecrementResponse = {
  type: 'decrement';
  postId: string;
  count: number;
};

// Game Management API Types
export interface CreateGameRequest {
  rumorSeed: string;
  hostUserId: string;
  subredditName: string;
}

export interface CreateGameResponse {
  gameId: string;
  postId: string;
  joinUrl: string;
}

export interface GameStatusResponse {
  gameId: string;
  phase: GamePhase;
  playerCount: number;
  timeRemaining: number;
  playerRole?: PlayerRole;
  rumorSeed: string;
}

// Player Management API Types
export interface JoinGameRequest {
  gameId: string;
  userId: string;
  reactionType: string;
}

export interface JoinGameResponse {
  success: boolean;
  playerRole?: PlayerRole;
  gamePhase: GamePhase;
  message?: string;
}

export interface RoleAssignmentRequest {
  gameId: string;
  playerIds: string[];
}

export interface RoleAssignmentResponse {
  assignments: Record<string, PlayerRole>;
  distributionStats: {
    truthTellers: number;
    deceivers: number;
    spies: number;
  };
}

// Evidence Management API Types
export interface SubmitEvidenceRequest {
  gameId: string;
  playerId: string;
  evidence: Omit<EvidenceItem, 'evidenceId' | 'submittedAt' | 'votes' | 'flagged'>[];
}

export interface SubmitEvidenceResponse {
  submissionId: string;
  timestamp: Date;
  evidenceCount: number;
}

export interface EvidenceListResponse {
  evidence: PublicEvidenceItem[];
  totalCount: number;
  submissionDeadline: Date;
}

// Voting API Types
export interface CastVoteRequest {
  gameId: string;
  playerId: string;
  evidenceId: string;
  vote: 'up' | 'down';
}

export interface CastVoteResponse {
  voteId: string;
  currentTally: VoteTally;
}

export interface VoteResultsResponse {
  evidenceResults: EvidenceVoteResult[];
  topVoted: string[];
  votingStats: VotingStatistics;
}

export interface EvidenceVoteResult {
  evidenceId: string;
  finalTally: VoteTally;
  rank: number;
}

export interface VotingStatistics {
  totalVotes: number;
  participationRate: number;
  averageVotesPerPlayer: number;
}

// Results and Scoring API Types
export interface GameResults {
  gameId: string;
  finalPhase: GamePhase;
  playerResults: PlayerResult[];
  communityStats: CommunityStats;
  winConditions: WinConditionResult[];
}

export interface PlayerResult {
  playerId: string;
  username: string;
  role: PlayerRole;
  performance: PlayerPerformance;
  awards: string[];
}

export interface CommunityStats {
  totalPlayers: number;
  accuracyScore: number;
  deceiversCaught: number;
  spyEffectiveness: number;
  evidenceQuality: number;
}

export interface WinConditionResult {
  condition: string;
  achieved: boolean;
  description: string;
  reward?: string;
}

// Spy-specific API Types
export interface SpyNominationRequest {
  gameId: string;
  spyId: string;
  suspiciousPlayerIds: string[];
}

export interface SpyNominationResponse {
  nominationId: string;
  nominationCount: number;
  maxNominations: number;
}

// Notification API Types
export interface NotificationRequest {
  gameId: string;
  playerId: string;
  type: 'deadline_reminder' | 'phase_change' | 'achievement' | 'game_update';
  message: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface NotificationResponse {
  notificationId: string;
  delivered: boolean;
  deliveryMethod: 'dm' | 'in_app' | 'both';
}

// Error response type
export interface APIErrorResponse {
  status: 'error';
  message: string;
  code?: string;
  details?: Record<string, string | number | boolean>;
}
