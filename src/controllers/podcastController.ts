import { IncomingMessage, ServerResponse } from 'http';
import { PodcastService } from '../services/podcastService';
import { sendError, sendSuccess } from '../utils/http';
import { AppError } from '../errors/AppError';

/**
 * Camada de controller: traduz a requisição HTTP para chamadas de serviço
 * e formata a resposta. Não contém regra de negócio.
 */
export class PodcastController {
  constructor(private readonly service: PodcastService) {}

  listPodcasts(_req: IncomingMessage, res: ServerResponse, query: URLSearchParams): void {
    try {
      const category = query.get('category') ?? undefined;
      const podcasts = this.service.listPodcasts(category);
      sendSuccess(res, podcasts);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  filterEpisodes(_req: IncomingMessage, res: ServerResponse, query: URLSearchParams): void {
    try {
      const name = query.get('name') ?? undefined;
      const podcast = query.get('podcast') ?? undefined;
      const episodes = this.service.filterEpisodes({ name, podcast });
      sendSuccess(res, episodes);
    } catch (error) {
      this.handleError(res, error);
    }
  }

  private handleError(res: ServerResponse, error: unknown): void {
    if (error instanceof AppError) {
      sendError(res, error.statusCode, error.message);
      return;
    }
    console.error('Erro inesperado:', error);
    sendError(res, 500, 'Erro interno do servidor');
  }
}
