# Stock Market Portfolio

A full-stack web application for managing and tracking your stock market investments. This application allows users to  manage their stock portfolios, track real-time stock prices, and analyze their investment performance.

## Features

- Real-time stock price tracking using WebSocket connections
- User authentication and profile management
- Automated price updates via background services
- Real-time portfolio value calculations

![Dashboard Screenshot](/screenshots/Screenshot%202025-11-11%20230924.png)

---

## ✨ Features

### Core Features

- **📊 Real-time Stock Data** - Live updates for NSE & BSE stocks
- **🌓 Dark/Light Mode** - Seamless theme switching with persistent preferences
- **📱 Responsive Design** - Works perfectly on all devices
- **🎨 Modern UI** - Built with TailwindCSS and Lucide icons

## Architecture

### Backend Architecture

- **Node.js & Express**: RESTful API server
- **WebSocket Server**: Real-time price updates and portfolio changes
- **Background Services**: 
  - Automated stock price updates
  - Market data synchronization
  - Portfolio value calculations

### Frontend Architecture
- **React.js**: Single page application
- **WebSocket Client**: Real-time data updates
- **Axios**: HTTP client for API communication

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

## Project Setup

### Install Dependencies

To install all required dependencies, run:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd frontend
npm install
```

### Setting Up the Development Environment

1. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create a .env file with necessary configurations
   npm run dev
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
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
