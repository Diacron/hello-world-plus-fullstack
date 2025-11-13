// Import React and two important hooks: useState (for managing data) and useEffect (for running code when component loads)
import React, { useState, useEffect } from 'react';

// Define our main App component - this is the function that creates our user interface
function App() {
  // Create a state variable called 'message' with initial value 'Loading...'
  // useState returns two things: the current value (message) and a function to update it (setMessage)
  const [message, setMessage] = useState('Loading...');

  // useEffect runs code when the component first loads (like when the page opens)
  // The empty array [] at the end means this only runs once when the component mounts
  useEffect(() => {
    // fetch() is a built-in JavaScript function that makes HTTP requests to servers
    // It sends a GET request (by default) to the specified URL and returns a Promise
    // A Promise represents a value that will be available in the future (asynchronous operation)
    // The request is sent to the backend, and while waiting for a response, the code continues running
    fetch('http://localhost:3001/api/hello')
      // .then() handles what happens when the Promise resolves (request succeeds)
      // 'res' is the Response object returned by fetch - it contains the raw HTTP response
      // res.json() converts the response body from JSON text into a JavaScript object
      // IMPORTANT: res.json() also returns a Promise, which gets passed to the NEXT .then()
      .then(res => res.json())
      // This .then() receives the JavaScript object that res.json() returned (passed from above)
      // 'data' contains our parsed object: { message: 'Hello World from the backend!' }
      // We extract data.message and use setMessage() to update our component's state
      // Each .then() receives whatever value the previous .then() returned
      .then(data => setMessage(data.message))
      // .catch() handles any errors that occur in ANY part of the chain above
      // If fetch fails, or res.json() fails, or anything throws an error, this runs
      .catch(err => setMessage('Error connecting to backend'));
  }, []);

  // Return the JSX (HTML-like code) that defines what appears on the screen
  return (
    // A centered container div with some spacing from the top
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      {/* Display the message inside an h1 heading - this will show 'Loading...', then the backend message, or an error */}
      <h1>{message}</h1>
    </div>
  );
}

// Export the App component so it can be imported and used in other files (like main.jsx)
export default App;
