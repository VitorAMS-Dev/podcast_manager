import podcastsData from '../data/podcasts.json';
import { Podcast, Episode } from '../models/podcast';

/**
 * Camada de acesso a dados. Em um cenário real, isso conversaria com um banco
 * de dados; aqui simulamos a persistência com um array em memória carregado
 * a partir de um JSON mockado.
 */
export class PodcastRepository {
  private readonly podcasts: Podcast[] = podcastsData as Podcast[];

  findAll(): Podcast[] {
    return this.podcasts;
  }

  findByCategory(category: string): Podcast[] {
    const normalized = category.trim().toLowerCase();
    return this.podcasts.filter(
      (podcast) => podcast.category.toLowerCase() === normalized,
    );
  }

  findById(id: number): Podcast | undefined {
    return this.podcasts.find((podcast) => podcast.id === id);
  }

  findEpisodes(): Episode[] {
    return this.podcasts.flatMap((podcast) => podcast.episodes);
  }
}
