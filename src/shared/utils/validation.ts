// Validation utilities for game data
import { GameState } from '../types/game';
import { PlayerState } from '../types/player';
import { EvidenceItem } from '../types/evidence';

export function validateGameState(gameState: GameState): boolean {
  if (!gameState.gameId || !gameState.phase || !gameState.playerIds) {
    return false;
  }

  return (
    gameState.playerIds.length >= gameState.settings.minPlayers &&
    gameState.playerIds.length <= gameState.settings.maxPlayers
  );
}

export function validatePlayer(player: PlayerState): boolean {
  return !!(player.playerId && player.username && player.role);
}

export function validateEvidence(evidence: EvidenceItem): boolean {
  return !!(evidence.evidenceId && evidence.content && evidence.playerId);
}
