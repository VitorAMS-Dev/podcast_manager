import http, { IncomingMessage, ServerResponse } from 'http';
import { Router } from './routes/router';
import { PodcastController } from './controllers/podcastController';
import { PodcastService } from './services/podcastService';
import { PodcastRepository } from './repositories/podcastRepository';
import { sendError } from './utils/http';

const PORT = Number(process.env.PORT) || 3000;

// Injeção de dependências manual, mantendo as camadas desacopladas
const repository = new PodcastRepository();
const service = new PodcastService(repository);
const controller = new PodcastController(service);
const router = new Router(controller);

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  try {
    router.handle(req, res);
  } catch (error) {
    console.error('Erro não tratado no servidor:', error);
    sendError(res, 500, 'Erro interno do servidor');
  }
});

server.listen(PORT, () => {
  console.log(`🎙️  Podcast Manager API rodando em http://localhost:${PORT}`);
});
