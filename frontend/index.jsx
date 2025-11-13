/*
  APP WORKFLOW - INDEX.JSX ROLE:

  This file is the "bootstrapper" or startup file for your React application. Here's its role in the workflow:

  1. index.html loads this file via a <script> tag
  2. This file imports React libraries and your main App component
  3. It finds the empty <div id="root"> in index.html
  4. It creates a React root and "mounts" (renders) your App component into that div
  5. From this point forward, React takes over and manages everything inside the #root div
  6. The App component then loads, makes its fetch request to the backend, and displays the result

  Think of this file as the bridge between the static HTML (index.html) and your dynamic React application (App.jsx).
  It's the file that tells React "start here and take control of this part of the page."
*/

// Import the base React library - needed for JSX and React features
import React from 'react';

// Import ReactDOM - the library that connects React to the browser's DOM (Document Object Model)
// We specifically import the 'client' version which is used for browser-based React apps
import ReactDOM from 'react-dom/client';

// Import our main App component from App.jsx - this is the root component of our application
import App from './App';

// This is where the magic happens - we're telling React to take control of the page:
// 1. document.getElementById('root') finds the <div id="root"> in index.html
// 2. ReactDOM.createRoot() creates a React root at that DOM element
// 3. .render() tells React what to display inside that root
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode is a development tool that helps catch potential problems in your app
  // It runs extra checks and warnings (only in development, not in production builds)
  <React.StrictMode>
    {/* This renders our App component - everything in App.jsx will appear inside the #root div */}
    <App />
  </React.StrictMode>
);
