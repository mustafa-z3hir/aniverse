import app from './app';
import { config } from './utils/config';
import { setupWebSocket } from './websocket/handler';
import http from 'http';

const server = http.createServer(app);

// WebSocket kurulumu
setupWebSocket(server);

server.listen(config.port, () => {
  console.log(`[AniVerse] Sunucu ${config.port} portunda calisiyor`);
  console.log(`[AniVerse] Ortam: ${config.nodeEnv}`);
  console.log(`[AniVerse] API: http://localhost:${config.port}/api`);
});

export default server;
