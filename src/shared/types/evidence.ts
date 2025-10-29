// Evidence submission and management types
export enum EvidenceType {
  TEXT = 'text',
  IMAGE = 'image',
  REDDIT_LINK = 'reddit_link',
}

export interface EvidenceItem {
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

export interface EvidenceMetadata {
  redditLink?: RedditLinkMetadata;
  image?: ImageMetadata;
  textAnalysis?: TextAnalysisMetadata;
}

export interface RedditLinkMetadata {
  url: string;
  title: string;
  subreddit: string;
  author: string;
  score: number;
  createdAt: Date;
  thumbnail?: string;
  preview?: string;
}

export interface ImageMetadata {
  originalUrl: string;
  processedUrl?: string;
  width: number;
  height: number;
  fileSize: number;
  mimeType: string;
  hasEdits: boolean;
  editHistory?: ImageEdit[];
}

export interface ImageEdit {
  type: 'text_overlay' | 'filter' | 'crop' | 'resize';
  parameters: Record<string, string | number | boolean>;
  timestamp: Date;
}

export interface TextAnalysisMetadata {
  wordCount: number;
  sentiment?: 'positive' | 'negative' | 'neutral';
  readabilityScore?: number;
  containsLinks: boolean;
  flaggedTerms?: string[];
}

// Public evidence item (without sensitive metadata)
export interface PublicEvidenceItem {
  evidenceId: string;
  type: EvidenceType;
  content: string;
  submittedAt: Date;
  voteCount: VoteTally;
  metadata: PublicEvidenceMetadata;
}

export interface PublicEvidenceMetadata {
  redditLink?: Pick<RedditLinkMetadata, 'title' | 'subreddit' | 'thumbnail'>;
  image?: Pick<ImageMetadata, 'width' | 'height'>;
  textAnalysis?: Pick<TextAnalysisMetadata, 'wordCount'>;
}

export interface VoteRecord {
  voteId: string;
  playerId: string;
  evidenceId: string;
  vote: 'up' | 'down';
  timestamp: Date;
}

export interface VoteTally {
  up: number;
  down: number;
  total: number;
  score: number; // up - down
}
