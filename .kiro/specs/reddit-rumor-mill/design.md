# Design Document

## Overview

Reddit Rumor Mill is an asynchronous multiplayer social deduction game built on Reddit's Devvit Web platform. The system supports 50-500+ concurrent players in collaborative truth-hunting experiences that span 24-48 hour gameplay cycles. The architecture leverages React for the client interface, Express for server endpoints, and Redis for persistent game state management.

The game operates through Interactive Posts where players join via reactions, receive secret role assignments, submit evidence during timed phases, vote on submissions, and participate in community-driven reveals. The design emphasizes asynchronous gameplay patterns that work within Reddit's serverless constraints while maintaining engaging multiplayer experiences.

## Architecture

### High-Level System Architecture

```mermaid
graph TB
    subgraph "Reddit Platform"
        IP[Interactive Post]
        RR[Reaction System]
        API[Reddit API]
        DM[Direct Messages]
    end

    subgraph "Devvit Web App"
        subgraph "Client Layer"
            RC[React Components]
            SS[Splash Screen]
            EF[Evidence Forms]
            VU[Voting UI]
            RD[Results Display]
        end

        subgraph "Server Layer"
            ER[Express Router]
            GM[Game Manager]
            RM[Role Manager]
            SM[Scoring Manager]
            NS[Notification Service]
        end

        subgraph "Data Layer"
            RD_DB[Redis Database]
            GS[Game State]
            PS[Player State]
            ES[Evidence Store]
        end
    end

    IP --> RC
    RR --> ER
    RC --> ER
    ER --> GM
    GM --> RD_DB
    ER --> API
    NS --> DM
```

### Component Interaction Flow

```mermaid
sequenceDiagram
    participant H as Host User
    participant P as Player User
    participant C as Client App
    participant S as Server API
    participant R as Redis
    participant RA as Reddit API

    H->>C: Create Game with Rumor Seed
    C->>S: POST /api/game/create
    S->>R: Store game instance
    S->>RA: Create Interactive Post

    P->>RA: Add reaction to post
    RA->>S: Webhook notification
    S->>R: Add player to game
    S->>R: Check player count

    Note over S,R: Auto-start when minimum reached
    S->>R: Assign roles randomly
    S->>RA: Send role DMs to players

    P->>C: Submit evidence
    C->>S: POST /api/evidence/submit
    S->>R: Store evidence with metadata

    Note over S,R: After 24h submission window
    S->>RA: Create voting post
    P->>C: Vote on evidence
    C->>S: POST /api/vote/cast
    S->>R: Store vote data

    Note over S,R: After 48h total cycle
    S->>R: Calculate results
    S->>RA: Create results post
    S->>RA: Award badges/flair
```

## Components and Interfaces

### Client Components

#### SplashScreen Component

```typescript
interface SplashScreenProps {
  onComplete: () => void;
  gameId: string;
}

interface SplashScreenState {
  animationPhase: 'intro' | 'tutorial' | 'complete';
  tutorialStep: number;
  userProgress: TutorialProgress;
}
```

**Responsibilities:**

- Render animated "rumor vortex" using Canvas API
- Display interactive tutorial tooltips
- Track user completion status
- Provide role explanation overlays

#### GameLobby Component

```typescript
interface GameLobbyProps {
  gameState: GameState;
  playerCount: number;
  maxPlayers: number;
  rumorSeed: string;
}
```

**Responsibilities:**

- Display current player count and rumor seed
- Show real-time join status
- Provide game rules and timeline
- Handle host game start controls

#### EvidenceSubmission Component

```typescript
interface EvidenceSubmissionProps {
  playerRole: PlayerRole;
  timeRemaining: number;
  onSubmit: (evidence: EvidenceItem[]) => void;
}

interface EvidenceItem {
  type: 'text' | 'image' | 'reddit_link';
  content: string;
  metadata?: RedditLinkMetadata | ImageMetadata;
}
```

**Responsibilities:**

- Render role-specific submission forms
- Handle text input, image upload, and Reddit link fetching
- Provide Canvas overlay tools for Deceivers
- Display submission countdown timer
- Validate evidence before submission

#### VotingInterface Component

```typescript
interface VotingInterfaceProps {
  evidenceItems: EvidenceItem[];
  votingDeadline: Date;
  onVote: (evidenceId: string, vote: 'up' | 'down') => void;
}
```

**Responsibilities:**

- Display all submitted evidence as cards
- Enable upvote/downvote interactions
- Show real-time vote tallies
- Prevent voting on own submissions
- Display voting progress and deadline

#### ResultsDisplay Component

```typescript
interface ResultsDisplayProps {
  gameResults: GameResults;
  playerPerformance: PlayerPerformance;
  communityStats: CommunityStats;
}
```

**Responsibilities:**

- Reveal player roles anonymously
- Display accuracy scores and statistics
- Show badge/flair awards
- Provide shareable achievement cards
- Enable results navigation and filtering

### Server API Endpoints

#### Game Management Endpoints

**POST /api/game/create**

```typescript
interface CreateGameRequest {
  rumorSeed: string;
  hostUserId: string;
  subredditName: string;
}

interface CreateGameResponse {
  gameId: string;
  postId: string;
  joinUrl: string;
}
```

**GET /api/game/:gameId/status**

```typescript
interface GameStatusResponse {
  gameId: string;
  phase: GamePhase;
  playerCount: number;
  timeRemaining: number;
  playerRole?: PlayerRole;
}
```

#### Player Management Endpoints

**POST /api/player/join**

```typescript
interface JoinGameRequest {
  gameId: string;
  userId: string;
  reactionType: string;
}

interface JoinGameResponse {
  success: boolean;
  playerRole?: PlayerRole;
  gamePhase: GamePhase;
}
```

**POST /api/player/assign-roles**

```typescript
interface RoleAssignmentRequest {
  gameId: string;
  playerIds: string[];
}

interface RoleAssignmentResponse {
  assignments: Record<string, PlayerRole>;
  distributionStats: RoleDistribution;
}
```

#### Evidence Management Endpoints

**POST /api/evidence/submit**

```typescript
interface SubmitEvidenceRequest {
  gameId: string;
  playerId: string;
  evidence: EvidenceItem[];
}

interface SubmitEvidenceResponse {
  submissionId: string;
  timestamp: Date;
  evidenceCount: number;
}
```

**GET /api/evidence/:gameId/list**

```typescript
interface EvidenceListResponse {
  evidence: PublicEvidenceItem[];
  totalCount: number;
  submissionDeadline: Date;
}
```

#### Voting Endpoints

**POST /api/vote/cast**

```typescript
interface CastVoteRequest {
  gameId: string;
  playerId: string;
  evidenceId: string;
  vote: 'up' | 'down';
}

interface CastVoteResponse {
  voteId: string;
  currentTally: VoteTally;
}
```

**GET /api/vote/:gameId/results**

```typescript
interface VoteResultsResponse {
  evidenceResults: EvidenceVoteResult[];
  topVoted: string[];
  votingStats: VotingStatistics;
}
```

## Data Models

### Core Game Models

#### GameState Model

```typescript
interface GameState {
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

enum GamePhase {
  LOBBY = 'lobby',
  ROLE_ASSIGNMENT = 'role_assignment',
  EVIDENCE_SUBMISSION = 'evidence_submission',
  VOTING = 'voting',
  RESULTS = 'results',
  COMPLETED = 'completed',
}
```

#### PlayerState Model

```typescript
interface PlayerState {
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

enum PlayerRole {
  TRUTH_TELLER = 'truth_teller',
  DECEIVER = 'deceiver',
  SPY = 'spy',
}
```

#### Evidence Model

```typescript
interface EvidenceItem {
  evidenceId: string;
  gameId: string;
  playerId: string;
  type: EvidenceType;
  content: string;
  metadata: EvidenceMetadata;
  submittedAt: Date;
  votes: VoteRecord[];
  flagged: boolean;
}

enum EvidenceType {
  TEXT = 'text',
  IMAGE = 'image',
  REDDIT_LINK = 'reddit_link',
}

interface EvidenceMetadata {
  redditLink?: RedditLinkMetadata;
  image?: ImageMetadata;
  textAnalysis?: TextAnalysisMetadata;
}
```

### Redis Data Structure

#### Game Data Storage

```typescript
// Game instances stored as hash
// Key: game:{gameId}
interface RedisGameData {
  state: string; // JSON serialized GameState
  players: string; // JSON array of player IDs
  evidence: string; // JSON array of evidence IDs
  votes: string; // JSON object of vote tallies
  results: string; // JSON serialized results
}

// Player data stored as hash
// Key: player:{gameId}:{playerId}
interface RedisPlayerData {
  role: string;
  evidence_submitted: string; // boolean as string
  votes_cast: string; // number as string
  performance: string; // JSON serialized performance
}

// Evidence items stored as hash
// Key: evidence:{evidenceId}
interface RedisEvidenceData {
  game_id: string;
  player_id: string;
  type: string;
  content: string;
  metadata: string; // JSON serialized
  votes_up: string; // number as string
  votes_down: string; // number as string
}
```

## Error Handling

### Client-Side Error Handling

#### Network Error Recovery

```typescript
class APIClient {
  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit,
    retries: number = 3
  ): Promise<T> {
    try {
      const response = await fetch(endpoint, options);
      if (!response.ok) {
        throw new APIError(response.status, await response.text());
      }
      return await response.json();
    } catch (error) {
      if (retries > 0 && this.isRetryableError(error)) {
        await this.delay(1000 * (4 - retries));
        return this.makeRequest(endpoint, options, retries - 1);
      }
      throw error;
    }
  }
}
```

#### User Experience Error States

- **Network Offline**: Display cached game state with sync indicator
- **API Timeout**: Show retry button with exponential backoff
- **Validation Errors**: Inline form validation with clear messaging
- **Permission Errors**: Redirect to appropriate Reddit authentication

### Server-Side Error Handling

#### Reddit API Rate Limiting

```typescript
class RedditAPIManager {
  private rateLimiter = new RateLimiter({
    tokensPerInterval: 100,
    interval: 'minute',
  });

  async makeRedditAPICall<T>(endpoint: string, data: any): Promise<T> {
    await this.rateLimiter.removeTokens(1);

    try {
      return await reddit.api(endpoint, data);
    } catch (error) {
      if (error.status === 429) {
        // Rate limited - queue for retry
        await this.queueForRetry(endpoint, data);
        throw new RateLimitError('Reddit API rate limit exceeded');
      }
      throw error;
    }
  }
}
```

#### Data Consistency Handling

```typescript
class GameStateManager {
  async updateGamePhase(gameId: string, newPhase: GamePhase): Promise<void> {
    const transaction = redis.multi();

    try {
      // Atomic update with validation
      transaction.hget(`game:${gameId}`, 'phase');
      transaction.hset(`game:${gameId}`, 'phase', newPhase);
      transaction.hset(`game:${gameId}`, 'updated_at', Date.now());

      const results = await transaction.exec();

      if (!results || results.some(([err]) => err)) {
        throw new DataConsistencyError('Failed to update game phase');
      }

      // Trigger phase-specific actions
      await this.handlePhaseTransition(gameId, newPhase);
    } catch (error) {
      await transaction.discard();
      throw error;
    }
  }
}
```

## Testing Strategy

### Unit Testing Approach

#### Component Testing with React Testing Library

```typescript
// Example test for EvidenceSubmission component
describe('EvidenceSubmission', () => {
  it('should render role-specific forms for Truth Tellers', () => {
    render(
      <EvidenceSubmission
        playerRole={PlayerRole.TRUTH_TELLER}
        timeRemaining={3600}
        onSubmit={mockSubmit}
      />
    );

    expect(screen.getByText('Submit Genuine Evidence')).toBeInTheDocument();
    expect(screen.getByLabelText('Reddit Link')).toBeInTheDocument();
    expect(screen.queryByText('Canvas Editor')).not.toBeInTheDocument();
  });

  it('should provide canvas tools for Deceivers', () => {
    render(
      <EvidenceSubmission
        playerRole={PlayerRole.DECEIVER}
        timeRemaining={3600}
        onSubmit={mockSubmit}
      />
    );

    expect(screen.getByText('Canvas Editor')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add Text Overlay' })).toBeInTheDocument();
  });
});
```

#### API Endpoint Testing

```typescript
describe('Game Management API', () => {
  beforeEach(async () => {
    await redis.flushall();
  });

  it('should create game with valid rumor seed', async () => {
    const response = await request(app)
      .post('/api/game/create')
      .send({
        rumorSeed: 'Is this meme actually real?',
        hostUserId: 'test_user_123',
        subredditName: 'test_subreddit',
      })
      .expect(200);

    expect(response.body.gameId).toBeDefined();
    expect(response.body.postId).toBeDefined();

    // Verify game stored in Redis
    const gameData = await redis.hget(`game:${response.body.gameId}`, 'state');
    expect(JSON.parse(gameData).rumorSeed).toBe('Is this meme actually real?');
  });
});
```

### Integration Testing Strategy

#### Multiplayer Simulation Testing

```typescript
class MultiplayerTestHarness {
  async simulateGameFlow(playerCount: number): Promise<GameResults> {
    // Create game
    const game = await this.createTestGame();

    // Simulate player joins
    const players = await this.simulatePlayerJoins(game.gameId, playerCount);

    // Trigger role assignment
    await this.triggerRoleAssignment(game.gameId);

    // Simulate evidence submission
    await this.simulateEvidenceSubmission(players);

    // Simulate voting phase
    await this.simulateVotingPhase(players);

    // Verify results calculation
    return await this.getGameResults(game.gameId);
  }
}
```

#### Performance Testing

```typescript
describe('Scalability Tests', () => {
  it('should handle 500 concurrent players', async () => {
    const startTime = Date.now();

    const gameResults = await testHarness.simulateGameFlow(500);

    const duration = Date.now() - startTime;
    expect(duration).toBeLessThan(30000); // Under 30 seconds
    expect(gameResults.playerCount).toBe(500);
    expect(gameResults.completionRate).toBeGreaterThan(0.95);
  });
});
```

### End-to-End Testing

#### Automated Browser Testing

```typescript
describe('Complete Game Flow E2E', () => {
  it('should complete full game cycle', async () => {
    // Host creates game
    await page.goto('/create-game');
    await page.fill('[data-testid="rumor-seed"]', 'Test rumor seed');
    await page.click('[data-testid="create-game"]');

    // Players join via reactions (simulated)
    await simulateReactionJoins(10);

    // Verify role assignments
    await page.waitForSelector('[data-testid="role-assignment"]');

    // Submit evidence
    await page.fill('[data-testid="evidence-text"]', 'Test evidence');
    await page.click('[data-testid="submit-evidence"]');

    // Vote on evidence
    await page.click('[data-testid="vote-up-0"]');

    // Verify results display
    await page.waitForSelector('[data-testid="game-results"]');
    expect(await page.textContent('[data-testid="accuracy-score"]')).toContain('%');
  });
});
```

### Testing Data and Fixtures

#### Mock Game States

```typescript
export const mockGameStates = {
  lobby: {
    gameId: 'test-game-123',
    phase: GamePhase.LOBBY,
    playerIds: ['player1', 'player2'],
    rumorSeed: 'Is this conspiracy theory real?',
  },

  evidenceSubmission: {
    gameId: 'test-game-456',
    phase: GamePhase.EVIDENCE_SUBMISSION,
    playerIds: ['player1', 'player2', 'player3'],
    phaseDeadlines: {
      evidenceSubmission: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  },
};
```

#### Test Utilities

```typescript
export class TestGameBuilder {
  static async createGameWithPlayers(
    playerCount: number,
    phase: GamePhase = GamePhase.LOBBY
  ): Promise<{ gameId: string; players: PlayerState[] }> {
    const gameId = `test-${Date.now()}`;
    const players = Array.from({ length: playerCount }, (_, i) => ({
      playerId: `player-${i}`,
      gameId,
      username: `testuser${i}`,
      role: this.assignTestRole(i, playerCount),
      joinedAt: new Date(),
      evidenceSubmitted: false,
      votescast: 0,
      performance: { score: 0, accuracy: 0 },
      notifications: { enabled: true },
    }));

    await redis.hset(
      `game:${gameId}`,
      'state',
      JSON.stringify({
        gameId,
        phase,
        playerIds: players.map((p) => p.playerId),
        createdAt: new Date(),
      })
    );

    return { gameId, players };
  }
}
```
