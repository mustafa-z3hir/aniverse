import { Server } from 'http';
import { WebSocketServer, WebSocket } from 'ws';

interface WSClient {
  ws: WebSocket;
  userId?: string;
  room?: string;
}

const clients: Set<WSClient> = new Set();

export function setupWebSocket(server: Server): void {
  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws: WebSocket) => {
    const client: WSClient = { ws };
    clients.add(client);

    console.log('[WebSocket] Yeni baglanti kuruldu');

    ws.on('message', (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());
        handleMessage(client, message);
      } catch {
        ws.send(JSON.stringify({ type: 'error', message: 'Gecersiz mesaj formati' }));
      }
    });

    ws.on('close', () => {
      clients.delete(client);
      console.log('[WebSocket] Baglanti kapandi');
    });

    ws.on('error', (error) => {
      console.error('[WebSocket] Hata:', error.message);
      clients.delete(client);
    });

    // Hosgeldin mesaji gonder
    ws.send(JSON.stringify({
      type: 'connected',
      message: 'AniVerse WebSocket sunucusuna basariyla baglandiniz',
    }));
  });

  console.log('[WebSocket] Sunucu hazirlandi');
}

function handleMessage(client: WSClient, message: { type: string; payload?: Record<string, unknown> }): void {
  switch (message.type) {
    case 'auth':
      // Kullanici kimligini dogrula ve baglantiya ata
      client.userId = message.payload?.userId as string;
      client.ws.send(JSON.stringify({ type: 'auth_success' }));
      break;

    case 'join_room':
      // Odaya katil (bolum sohbeti icin)
      client.room = message.payload?.room as string;
      client.ws.send(JSON.stringify({ type: 'room_joined', room: client.room }));
      break;

    case 'chat_message':
      // Odadaki herkese mesaj gonder
      if (client.room) {
        broadcastToRoom(client.room, {
          type: 'chat_message',
          userId: client.userId,
          content: message.payload?.content,
          timestamp: new Date().toISOString(),
        }, client);
      }
      break;

    case 'watch_sync':
      // Birlikte izleme senkronizasyonu
      if (client.room) {
        broadcastToRoom(client.room, {
          type: 'watch_sync',
          userId: client.userId,
          currentTime: message.payload?.currentTime,
          isPlaying: message.payload?.isPlaying,
        }, client);
      }
      break;

    default:
      client.ws.send(JSON.stringify({ type: 'error', message: 'Bilinmeyen mesaj tipi' }));
  }
}

function broadcastToRoom(room: string, message: Record<string, unknown>, sender: WSClient): void {
  for (const client of clients) {
    if (client.room === room && client !== sender && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(JSON.stringify(message));
    }
  }
}
