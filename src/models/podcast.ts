export interface Episode {
  id: number;
  name: string;
  podcastId: number;
  durationMinutes: number;
  releaseDate: string; // ISO date
}

export interface Podcast {
  id: number;
  title: string;
  category: string;
  host: string;
  episodes: Episode[];
}

// DTO usado para respostas que não precisam expor todos os episódios (evita payloads gigantes)
export interface PodcastSummary {
  id: number;
  title: string;
  category: string;
  host: string;
  episodeCount: number;
}
