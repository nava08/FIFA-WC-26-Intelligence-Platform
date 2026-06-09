export interface PlayerStats {
  goals: number;
  assists: number;
  minutesPlayed: number;
  rating: number;
}

export interface Player {
  id: string;
  name: string;
  position: 'GK' | 'DF' | 'MF' | 'FW';
  teamId: string;
  teamName: string;
  jerseyNumber: number;
  stats: PlayerStats;
}