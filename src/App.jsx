import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [joke, setJoke] = useState(null);

  async function fetchJoke() {
    try {
      const response = await fetch("https://v2.jokeapi.dev/joke/Any");
      const data = await response.json();
      setJoke(data);
    } catch (error) {
      console.error("Error fetching joke:", error);
    }
  }

  useEffect(() => {
    fetchJoke(); // fetch once on load
  }, []);

  return (
    <div className="app">
      <h1>😂 Jokes API</h1>
      {joke ? (
        <div className="joke-box">
          <p><b>ID:</b> {joke.id}</p>
          <p><b>Type:</b> {joke.type}</p>
          {joke.type === "single" ? (
            <p><b>Joke:</b> {joke.joke}</p>
          ) : (
            <>
              <p><b>Setup:</b> {joke.setup}</p>
              <p><b>Punchline:</b> {joke.delivery}</p>
            </>
          )}
        </div>
      ) : (
        <p>Loading...</p>
      )}

      <button onClick={fetchJoke}>Get Another Joke</button>
    </div>
  );
}

export default App;
