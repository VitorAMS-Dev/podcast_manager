import { IncomingMessage, ServerResponse } from 'http';
import { URL } from 'url';
import { PodcastController } from '../controllers/podcastController';
import { sendError } from '../utils/http';

type RouteHandler = (
  req: IncomingMessage,
  res: ServerResponse,
  query: URLSearchParams,
) => void;

interface Route {
  method: string;
  // regex já compilada para o path, gerada a partir de um padrão simples "/api/podcasts"
  pattern: RegExp;
  handler: RouteHandler;
}

/**
 * Router minimalista feito à mão sobre o módulo nativo `http`.
 * Note que a ordem de registro importa: rotas mais específicas
 * (ex.: /api/podcasts/episode) devem vir antes das mais genéricas.
 */
export class Router {
  private readonly routes: Route[] = [];

  constructor(private readonly podcastController: PodcastController) {
    this.registerRoutes();
  }

  private registerRoutes(): void {
    this.get('/api/podcasts/episode', (req, res, query) =>
      this.podcastController.filterEpisodes(req, res, query),
    );

    this.get('/api/podcasts', (req, res, query) =>
      this.podcastController.listPodcasts(req, res, query),
    );
  }

  private get(path: string, handler: RouteHandler): void {
    this.routes.push({
      method: 'GET',
      pattern: new RegExp(`^${path}/?$`),
      handler,
    });
  }

  handle(req: IncomingMessage, res: ServerResponse): void {
    const method = req.method ?? 'GET';
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);

    const route = this.routes.find(
      (r) => r.method === method && r.pattern.test(url.pathname),
    );

    if (!route) {
      sendError(res, 404, `Rota ${method} ${url.pathname} não encontrada`);
      return;
    }

    route.handler(req, res, url.searchParams);
  }
}
