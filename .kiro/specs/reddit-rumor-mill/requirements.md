# Requirements Document

## Introduction

Reddit Rumor Mill is an asynchronous multiplayer social deduction game designed for Reddit's Devvit Web platform. The system enables 50-500+ players to participate in collaborative deception and truth-hunting experiences across subreddit communities. Players assume secret roles, submit evidence, and vote over 24-48 hour rounds to determine truth from deception, creating viral community engagement experiences.

## Glossary

- **Rumor_Mill_System**: The complete Reddit Rumor Mill application including web interface, backend logic, and Reddit integrations
- **Host_User**: A Reddit user who creates and initiates a new game instance
- **Player_User**: A Reddit user who joins an active game by reacting to the host post
- **Interactive_Post**: Reddit's Devvit feature that displays the game interface within a Reddit post
- **Truth_Teller**: Player role responsible for submitting genuine evidence and identifying deceivers
- **Deceiver**: Player role that submits plausible but fabricated evidence to mislead other players
- **Spy**: Player role that secretly identifies suspicious players while appearing as regular participants
- **Evidence_Item**: User-generated content submitted by players including text, images, or Reddit links
- **Game_Round**: A timed phase of gameplay lasting 24-48 hours with specific player actions
- **Rumor_Seed**: The initial prompt or topic that frames the game's central question or theme

## Requirements

### Requirement 1

**User Story:** As a Host_User, I want to create a new game with a custom rumor seed, so that I can initiate engaging social deduction experiences for my subreddit community.

#### Acceptance Criteria

1. WHEN a Host_User creates an Interactive_Post, THE Rumor_Mill_System SHALL display a form interface for entering a rumor seed prompt
2. THE Rumor_Mill_System SHALL validate that rumor seed text contains between 10 and 500 characters
3. WHEN a Host_User submits a valid rumor seed, THE Rumor_Mill_System SHALL create a new game instance with unique identifier
4. THE Rumor_Mill_System SHALL display the rumor seed prominently in the Interactive_Post interface
5. THE Rumor_Mill_System SHALL enable reaction-based player joining immediately after game creation

### Requirement 2

**User Story:** As a Player_User, I want to join games by reacting to posts, so that I can participate in social deduction experiences without complex registration processes.

#### Acceptance Criteria

1. WHEN a Player_User adds a thumbs-up reaction to an Interactive_Post, THE Rumor_Mill_System SHALL automatically enroll them in the game
2. THE Rumor_Mill_System SHALL enforce a maximum capacity of 500 players per game instance
3. WHEN the 500-player limit is reached, THE Rumor_Mill_System SHALL prevent additional players from joining
4. THE Rumor_Mill_System SHALL display current player count in real-time on the Interactive_Post
5. WHEN a Player_User removes their reaction, THE Rumor_Mill_System SHALL remove them from the game if it has not started

### Requirement 3

**User Story:** As a Player_User, I want to receive a secret role assignment, so that I can understand my objectives and gameplay mechanics.

#### Acceptance Criteria

1. WHEN a game reaches minimum 10 players and Host_User starts the game, THE Rumor_Mill_System SHALL randomly assign roles to all players
2. THE Rumor_Mill_System SHALL distribute roles with 70% Truth_Teller, 20% Deceiver, and 10% Spy allocation
3. THE Rumor_Mill_System SHALL display role assignment privately to each Player_User through direct message or private interface
4. THE Rumor_Mill_System SHALL include role-specific instructions and objectives in the assignment notification
5. THE Rumor_Mill_System SHALL maintain role anonymity throughout the game duration

### Requirement 4

**User Story:** As a Player_User, I want to view an animated splash screen with tutorial information, so that I can understand game mechanics before participating.

#### Acceptance Criteria

1. WHEN a Player_User first accesses the Interactive_Post, THE Rumor_Mill_System SHALL display an animated splash screen
2. THE Rumor_Mill_System SHALL render a "rumor vortex" animation using Canvas API with smooth 60fps performance
3. THE Rumor_Mill_System SHALL provide interactive tutorial tooltips explaining each role and round mechanics
4. WHEN a Player_User completes the tutorial, THE Rumor_Mill_System SHALL store their completion status to prevent repeated displays
5. THE Rumor_Mill_System SHALL allow players to access tutorial information at any time during gameplay

### Requirement 5

**User Story:** As a Truth_Teller, I want to submit genuine evidence items, so that I can help the community identify truth and expose deceivers.

#### Acceptance Criteria

1. DURING the 24-hour evidence submission window, THE Rumor_Mill_System SHALL provide Truth_Teller players with evidence submission forms
2. THE Rumor_Mill_System SHALL allow submission of 1-3 evidence items per Truth_Teller player
3. THE Rumor_Mill_System SHALL support text input, image upload with preview, and Reddit link fetching for evidence types
4. WHEN a Truth_Teller submits a Reddit link, THE Rumor_Mill_System SHALL validate the link and fetch preview metadata
5. THE Rumor_Mill_System SHALL store all evidence submissions with timestamps and player associations

### Requirement 6

**User Story:** As a Deceiver, I want to submit plausible but fabricated evidence, so that I can mislead other players while avoiding detection.

#### Acceptance Criteria

1. DURING the evidence submission window, THE Rumor_Mill_System SHALL provide Deceiver players with enhanced evidence creation tools
2. THE Rumor_Mill_System SHALL include a simple Canvas overlay tool for editing memes and images
3. THE Rumor_Mill_System SHALL allow Deceiver players to submit 1-3 fabricated evidence items
4. THE Rumor_Mill_System SHALL apply the same validation rules to Deceiver submissions as Truth_Teller submissions
5. THE Rumor_Mill_System SHALL not reveal the fabricated nature of Deceiver evidence during submission phase

### Requirement 7

**User Story:** As a Spy, I want to secretly nominate suspicious players, so that I can help identify deceivers without revealing my role.

#### Acceptance Criteria

1. DURING the evidence submission window, THE Rumor_Mill_System SHALL provide Spy players with a hidden voting interface
2. THE Rumor_Mill_System SHALL display a dropdown menu of all active players for suspicious player nominations
3. THE Rumor_Mill_System SHALL allow Spy players to nominate up to 3 suspicious players per round
4. THE Rumor_Mill_System SHALL keep Spy nominations completely hidden from other players
5. THE Rumor_Mill_System SHALL factor Spy nominations into final scoring calculations

### Requirement 8

**User Story:** As a Player_User, I want to vote on submitted evidence during voting rounds, so that I can participate in community truth determination.

#### Acceptance Criteria

1. WHEN the evidence submission window closes, THE Rumor_Mill_System SHALL display all submitted evidence as embedded comments
2. THE Rumor_Mill_System SHALL enable upvote and downvote functionality for each evidence item
3. THE Rumor_Mill_System SHALL track vote counts and display them in real-time during the 24-hour voting window
4. THE Rumor_Mill_System SHALL prevent players from voting on their own evidence submissions
5. WHEN the voting window closes, THE Rumor_Mill_System SHALL calculate final vote tallies for scoring

### Requirement 9

**User Story:** As a Player_User, I want to see game results and role reveals after rounds complete, so that I can understand outcomes and learn from the experience.

#### Acceptance Criteria

1. WHEN a 48-hour game round completes, THE Rumor_Mill_System SHALL automatically generate a follow-up post with results
2. THE Rumor_Mill_System SHALL reveal all player roles anonymously in the results display
3. THE Rumor_Mill_System SHALL calculate and display accuracy scores showing percentage of deceivers correctly identified
4. WHEN community accuracy exceeds 60%, THE Rumor_Mill_System SHALL award group badges to all participants
5. THE Rumor_Mill_System SHALL assign individual flair titles like "Master Spy" based on performance metrics

### Requirement 10

**User Story:** As a Player_User, I want to access the game on mobile devices with responsive design, so that I can participate regardless of my device type.

#### Acceptance Criteria

1. THE Rumor_Mill_System SHALL render all interface components responsively using mobile-first design principles
2. THE Rumor_Mill_System SHALL support both dark and light theme modes based on user preferences
3. THE Rumor_Mill_System SHALL ensure all interactive elements have minimum 44px touch targets for mobile accessibility
4. THE Rumor_Mill_System SHALL load the complete interface in under 2 seconds on standard mobile connections
5. THE Rumor_Mill_System SHALL maintain full functionality across iOS Safari, Android Chrome, and desktop browsers

### Requirement 11

**User Story:** As a Player_User, I want to receive notifications about game progress, so that I can stay engaged even when not actively viewing the post.

#### Acceptance Criteria

1. WHEN a Player_User misses evidence submission deadlines, THE Rumor_Mill_System SHALL send direct message summaries
2. THE Rumor_Mill_System SHALL notify players 4 hours before each phase deadline
3. WHEN a Player_User achieves notable performance, THE Rumor_Mill_System SHALL generate shareable achievement notifications
4. THE Rumor_Mill_System SHALL allow players to configure notification preferences for different game events
5. THE Rumor_Mill_System SHALL respect Reddit's messaging rate limits and user privacy settings

### Requirement 12

**User Story:** As a Host_User, I want the system to handle large player counts efficiently, so that games remain stable and performant with 500+ participants.

#### Acceptance Criteria

1. THE Rumor_Mill_System SHALL process player actions through batched API calls to maintain performance
2. THE Rumor_Mill_System SHALL implement rate limiting to comply with Reddit API quotas
3. WHEN API limits are approached, THE Rumor_Mill_System SHALL queue operations and retry with exponential backoff
4. THE Rumor_Mill_System SHALL maintain sub-3-second response times for all user interactions regardless of player count
5. THE Rumor_Mill_System SHALL gracefully handle network failures and provide appropriate user feedback
