// Import the Express library - a framework that makes it easy to build web servers in Node.js
const express = require('express');

// Import the CORS library - allows our server to accept requests from different domains (like our frontend)
const cors = require('cors');

// Create an Express application instance - this will be our web server
const app = express();

// Define which port our server will listen on - 3001 is a common choice for backend servers
const PORT = 3001;

// Enable CORS middleware - this allows our frontend (running on a different port) to communicate with this server
app.use(cors());

// Define a GET route at '/api/hello' - when someone visits this URL, the function will run
app.get('/api/hello', (req, res) => {
  // Send back a JSON response with a message - this data will be received by the frontend
  res.json({ message: 'Hello World from the backend!' });
});

// Start the server and listen for incoming requests on the specified PORT
app.listen(PORT, () => {
  // This message prints to the console when the server successfully starts
  console.log(`Server running on http://localhost:${PORT}`);
});
