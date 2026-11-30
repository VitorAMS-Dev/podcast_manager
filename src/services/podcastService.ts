import { PodcastRepository } from '../repositories/podcastRepository';
import { Episode, Podcast } from '../models/podcast';
import { NotFoundError } from '../errors/AppError';

export interface EpisodeFilterParams {
  name?: string;
  podcast?: string;
}

/**
 * Camada de regras de negócio. Não conhece detalhes de HTTP nem de
 * persistência — apenas orquestra o repositório e aplica validações/filtros.
 */
export class PodcastService {
  constructor(private readonly repository: PodcastRepository) {}

  listPodcasts(category?: string): Podcast[] {
    if (category && category.trim().length > 0) {
      return this.repository.findByCategory(category);
    }
    return this.repository.findAll();
  }

  getPodcastById(id: number): Podcast {
    const podcast = this.repository.findById(id);
    if (!podcast) {
      throw new NotFoundError(`Podcast com id ${id} não encontrado`);
    }
    return podcast;
  }

  filterEpisodes({ name, podcast }: EpisodeFilterParams): Episode[] {
    let episodes: Array<Episode & { podcastTitle: string }> = this.repository
      .findAll()
      .flatMap((p) => p.episodes.map((ep) => ({ ...ep, podcastTitle: p.title })));

    if (name && name.trim().length > 0) {
      const normalizedName = name.trim().toLowerCase();
      episodes = episodes.filter((ep) =>
        ep.name.toLowerCase().includes(normalizedName),
      );
    }

    if (podcast && podcast.trim().length > 0) {
      const normalizedPodcast = podcast.trim().toLowerCase();
      episodes = episodes.filter((ep) =>
        ep.podcastTitle.toLowerCase().includes(normalizedPodcast),
      );
    }

    return episodes;
  }
}
