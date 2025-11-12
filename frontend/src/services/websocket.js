class WebSocketService {
  constructor() {
    this.ws = null;
    this.subscribers = new Set();
  }

  connect() {
    if (this.ws?.readyState === WebSocket.OPEN) {
      console.log("WebSocket already connected");
      return;
    }

    try {
      this.ws = new WebSocket("ws://localhost:5001");

      this.ws.onopen = () => {
        console.log("WebSocket connected successfully");
      };

      this.ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          // console.log('Received message:', message);
          switch (message.type) {
            case "STOCK_UPDATE":
              this.notifySubscribers(message.data);
              break;
            case "CONNECTION_ESTABLISHED":
              console.log("Connection confirmed:", message.data.message);
              break;
            default:
              console.log("Received unknown message type:", message.type);
          }
        } catch (error) {
          console.error("Error processing message:", error);
        }
      };

      this.ws.onclose = () => {
        console.log("WebSocket disconnected");
      };

      this.ws.onerror = (error) => {
        console.error("WebSocket error:", error);
      };
    } catch (error) {
      console.error("Error creating WebSocket:", error);
    }
  }

  subscribe(callback) {
    this.subscribers.add(callback);

    // If we're not connected, try to connect
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      this.connect();
    }

    return () => this.subscribers.delete(callback);
  }

  notifySubscribers(data) {
    this.subscribers.forEach((callback) => {
      try {
        callback(data);
      } catch (error) {
        console.error("Error in subscriber callback:", error);
      }
    });
  }
}

export default new WebSocketService();
