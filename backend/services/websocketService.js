const WebSocket = require('ws');
let wss = null;

const initializeWebSocket = (server) => {
  if (wss) return wss;
  wss = new WebSocket.Server({ server });

  wss.on('connection', (ws) => {
    console.log('New WS client connected');
    ws.send(JSON.stringify({ type: 'CONNECTION_ESTABLISHED', data: { message: 'Connected to stock updates' } }));

    ws.on('error', (err) => console.error('WS client error', err.message));
    ws.on('close', () => console.log('WS client disconnected'));
  });

  wss.on('error', (err) => console.error('WS server error', err.message));
  return wss;
};

const broadcastStockUpdate = (stockData) => {
  if (!wss) {
    console.warn('WebSocket server not initialized');
    return;
  }

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      try {
        client.send(JSON.stringify(stockData));
      } catch (error) {
        console.error('Error sending message to client:', error);
      }
    }
  });
};



module.exports = { initializeWebSocket, broadcastStockUpdate };