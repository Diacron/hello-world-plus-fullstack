/*
  VITE CONFIGURATION FILE

  Vite is a modern build tool and development server for frontend applications. It provides:
  - Lightning-fast hot module replacement (HMR) - see your changes instantly without full page reloads
  - Optimized production builds - bundles and minifies your code for deployment
  - Built-in support for modern JavaScript features and JSX

  This configuration file tells Vite how to handle your project during development and when building for production.
*/

// Import the defineConfig utility from Vite - this provides TypeScript type hints and validation
import { defineConfig } from 'vite';

// Import the React plugin - this enables Vite to understand and process React/JSX syntax
import react from '@vitejs/plugin-react';

// Export the configuration object that Vite will use
export default defineConfig({
  // plugins: An array of Vite plugins to enable additional functionality
  // The react() plugin allows Vite to compile JSX and handle React-specific features
  plugins: [react()],

  // root: Tells Vite where your frontend source code is located
  // Without this, Vite would look in the project root directory by default
  root: 'frontend',

  // server: Configuration for the development server (when you run 'npm run dev')
  server: {
    // port: The port number where the frontend development server will run
    // Your app will be accessible at http://localhost:3000
    port: 3000
  }
});
