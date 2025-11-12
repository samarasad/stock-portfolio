# Stock Market Portfolio

A modern, real-time Indian stock market dashboard built with React, featuring dark mode, interactive charts, and comprehensive market data visualization.

![Dashboard Screenshot](/screenshots/Screenshot%202025-11-11%20230924.png)

---

## ✨ Features

### Core Features

- **📊 Real-time Stock Data** - Live updates for NSE & BSE stocks
- **🌓 Dark/Light Mode** - Seamless theme switching with persistent preferences
- **📱 Responsive Design** - Works perfectly on all devices
- **🎨 Modern UI** - Built with TailwindCSS and Lucide icons

### Frontend

- Loads default data on initialization
- Displays the initial data in a table
- Creates a WebSocket instance
- Waits for the backend to establish the connection
- Updates UI in real time when new data arrives

### Backend

- Starts as a separate service
- Initiates and accepts a WebSocket connection
- Fetches data from external APIs
- Sends live real-time updates to the frontend via WebSocket

---

## 🔄 System Flow Overview

1. Frontend starts
2. Loads and displays default data
3. Frontend creates a WebSocket instance
4. Backend starts
5. Backend initiates a WebSocket connection
6. Backend fetches data from APIs
7. Backend sends live updates through WebSocket
8. Frontend receives the data and updates the table in real time

---

## 📊 Flowchart

![Alt text](./flowchart.png)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🎨 Features Overview

### Dark Mode
- Persistent theme preference using localStorage
- Smooth transitions between themes
- System-wide dark mode support

### Real-time Updates
- Live stock prices from Yahoo Finance API
- Auto-refresh every 15 seconds
- Loading indicators during data fetch
- Graceful fallback to mock data if API fails

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
