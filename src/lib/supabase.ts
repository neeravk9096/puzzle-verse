import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface HighScoreRow {
  game_id: string;
  player_name: string;
  score: number;
  created_at: string;
}

export async function saveScore(gameId: string, playerName: string, score: number) {
  const { error } = await supabase
    .from('high_scores')
    .insert({ game_id: gameId, player_name: playerName, score });
  return !error;
}

export async function fetchTopScores(gameId: string, limit = 5): Promise<HighScoreRow[]> {
  const { data, error } = await supabase
    .from('high_scores')
    .select('game_id, player_name, score, created_at')
    .eq('game_id', gameId)
    .order('score', { ascending: false })
    .limit(limit);
  if (error) return [];
  return data ?? [];
}
