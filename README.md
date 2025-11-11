# Hello World Plus

A minimalist full-stack application to learn modern web development concepts.

## Stack

- **Backend**: Node.js + Express
- **Frontend**: React
- **Build Tool**: Vite

## Project Structure

```
hello-world-plus/
├── backend/
│   └── server.js          # Express API server
├── frontend/
│   ├── index.html         # HTML entry point
│   ├── index.jsx          # React entry point
│   └── App.jsx            # Main React component
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the application:
```bash
npm run dev
```

This starts both the backend (port 3001) and frontend (port 3000).

3. Open your browser to http://localhost:3000

## How It Works

1. **Backend** (`backend/server.js`): Creates an API endpoint at `/api/hello` that returns JSON
2. **Frontend** (`frontend/App.jsx`): Fetches data from the backend and displays it
3. **Vite**: Bundles the React code and provides hot-reloading during development

## What's Next?

- Add Docker for containerization
- Implement additional API endpoints
- Add styling with CSS
- Connect to a database
