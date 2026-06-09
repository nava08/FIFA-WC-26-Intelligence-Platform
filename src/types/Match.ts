export type MatchStatus = 'SCHEDULED' | 'LIVE' | 'FT' | 'HT' | 'ET';

export interface TeamSnapshot {
  id: string;
  name: string;
  isoCode: string;
  score: number;
}

export interface Match {
  id: string;
  stage: string;
  status: MatchStatus;
  minute: number;
  homeTeam: TeamSnapshot;
  awayTeam: TeamSnapshot;
  venue: string;
  timestamp: string;
}